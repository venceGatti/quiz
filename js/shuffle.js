/**
 * shuffle.js - Smart Stratified Anti-Clustering Shuffle per Quiz Interattivo
 *
 * Obiettivi:
 * 1. Copertura garantita: quando si estrae un sottoinsieme (limit < pool.length),
 *    garantisce che tutte le categorie presenti (capitoli/topic, difficoltà,
 *    origine ufficiale/aggiunta e stati di ripasso) compaiano almeno una volta
 *    il prima possibile.
 * 2. Anti-clustering (finestra scorrevole da 5 posizioni): minimizza la
 *    ripetizione ravvicinata di domande con stesso argomento, difficoltà,
 *    origine o stato, adattandosi automaticamente ai filtri attivi dell'utente.
 * 3. Imprevedibilità reale: tie-breaking casuale tra i migliori candidati a ogni passo.
 */
(function () {
  "use strict";

  const WINDOW_DECAY = [1.0, 0.6, 0.35, 0.2, 0.1];
  const WEIGHTS = {
    topic: 10,
    difficulty: 4,
    origin: 3,
    status: 2
  };

  function fisherYates(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = a[i];
      a[i] = a[j];
      a[j] = tmp;
    }
    return a;
  }

  function extractFeatures(q, getStatusBucket) {
    return {
      topic: String(q && q.topic ? q.topic : "other"),
      difficulty: String(q && q.difficulty ? q.difficulty : "medio"),
      origin: (q && q.custom) ? "custom" : "official",
      status: typeof getStatusBucket === "function" ? String(getStatusBucket(q)) : "seen"
    };
  }

  function collectDistinct(items, key) {
    const set = new Set();
    for (let i = 0; i < items.length; i++) set.add(items[i].feat[key]);
    return set;
  }

  /**
   * Selezione stratificata di `limit` elementi da `annotated` (già mescolato casualmente).
   * Assicura che ogni valore distinto di topic, difficulty, origin e status compaia
   * almeno una volta (compatibilmente con `limit`), poi bilancia i topic proporzionalmente.
   */
  function selectStratified(annotated, limit) {
    if (!limit || limit <= 0 || limit >= annotated.length) return annotated.slice();

    const pool = fisherYates(annotated);
    const chosen = [];
    const chosenSet = new Set();

    const covered = {
      topic: new Set(),
      difficulty: new Set(),
      origin: new Set(),
      status: new Set()
    };

    const allTopics = collectDistinct(pool, "topic");
    const allDiffs = collectDistinct(pool, "difficulty");
    const allOrigins = collectDistinct(pool, "origin");
    const allStatuses = collectDistinct(pool, "status");

    function pick(item) {
      chosen.push(item);
      chosenSet.add(item);
      covered.topic.add(item.feat.topic);
      covered.difficulty.add(item.feat.difficulty);
      covered.origin.add(item.feat.origin);
      covered.status.add(item.feat.status);
    }

    // Fase 1: copertura avida di tutte le categorie presenti (priorità: topic > difficulty > origin > status)
    while (chosen.length < limit) {
      const needTopic = covered.topic.size < allTopics.size;
      const needDiff = covered.difficulty.size < allDiffs.size;
      const needOrigin = covered.origin.size < allOrigins.size;
      const needStatus = covered.status.size < allStatuses.size;
      if (!needTopic && !needDiff && !needOrigin && !needStatus) break;

      let bestGain = 0;
      let bestCandidates = [];
      for (let i = 0; i < pool.length; i++) {
        const it = pool[i];
        if (chosenSet.has(it)) continue;
        let gain = 0;
        if (needTopic && !covered.topic.has(it.feat.topic)) gain += 10;
        if (needDiff && !covered.difficulty.has(it.feat.difficulty)) gain += 4;
        if (needOrigin && !covered.origin.has(it.feat.origin)) gain += 3;
        if (needStatus && !covered.status.has(it.feat.status)) gain += 2;
        if (gain > bestGain) {
          bestGain = gain;
          bestCandidates = [it];
        } else if (gain === bestGain && gain > 0) {
          bestCandidates.push(it);
        }
      }
      if (bestGain === 0 || bestCandidates.length === 0) break;
      pick(bestCandidates[Math.floor(Math.random() * bestCandidates.length)]);
    }

    // Fase 2: riempimento bilanciato (round-robin sui topic rimanenti per evitare squilibri)
    if (chosen.length < limit) {
      const byTopic = new Map();
      for (let i = 0; i < pool.length; i++) {
        const it = pool[i];
        if (chosenSet.has(it)) continue;
        const tk = it.feat.topic;
        if (!byTopic.has(tk)) byTopic.set(tk, []);
        byTopic.get(tk).push(it);
      }
      const topicKeys = fisherYates(Array.from(byTopic.keys()));
      let progress = true;
      while (chosen.length < limit && progress) {
        progress = false;
        for (let t = 0; t < topicKeys.length && chosen.length < limit; t++) {
          const bucket = byTopic.get(topicKeys[t]);
          if (bucket && bucket.length > 0) {
            pick(bucket.pop());
            progress = true;
          }
        }
      }
    }

    return chosen;
  }

  /**
   * Ordina gli elementi selezionati minimizzando le ripetizioni nella finestra scorrevole
   * delle ultime 5 posizioni e massimizzando la copertura precoce delle dimensioni attive.
   */
  function orderAntiCluster(selected) {
    if (selected.length <= 1) return selected.slice();

    const remaining = fisherYates(selected);
    const ordered = [];

    // Dimensioni con almeno 2 valori distinti (quelle costanti vengono ignorate automaticamente)
    const activeDims = {
      topic: collectDistinct(remaining, "topic").size > 1,
      difficulty: collectDistinct(remaining, "difficulty").size > 1,
      origin: collectDistinct(remaining, "origin").size > 1,
      status: collectDistinct(remaining, "status").size > 1
    };

    const seenInOrder = {
      topic: new Set(),
      difficulty: new Set(),
      origin: new Set(),
      status: new Set()
    };

    const totalDistinct = {
      topic: collectDistinct(remaining, "topic").size,
      difficulty: collectDistinct(remaining, "difficulty").size,
      origin: collectDistinct(remaining, "origin").size,
      status: collectDistinct(remaining, "status").size
    };

    while (remaining.length > 0) {
      let bestScore = Infinity;
      let bestIndices = [];

      const stillCovering =
        (activeDims.topic && seenInOrder.topic.size < totalDistinct.topic) ||
        (activeDims.difficulty && seenInOrder.difficulty.size < totalDistinct.difficulty) ||
        (activeDims.origin && seenInOrder.origin.size < totalDistinct.origin) ||
        (activeDims.status && seenInOrder.status.size < totalDistinct.status);

      const winLen = Math.min(WINDOW_DECAY.length, ordered.length);

      for (let i = 0; i < remaining.length; i++) {
        const cand = remaining[i].feat;
        let score = 0;

        // Penalità nella finestra scorrevole (ultime 5 domande)
        for (let d = 0; d < winLen; d++) {
          const prev = ordered[ordered.length - 1 - d].feat;
          const decay = WINDOW_DECAY[d];
          if (activeDims.topic && cand.topic === prev.topic) score += WEIGHTS.topic * decay;
          if (activeDims.difficulty && cand.difficulty === prev.difficulty) score += WEIGHTS.difficulty * decay;
          if (activeDims.origin && cand.origin === prev.origin) score += WEIGHTS.origin * decay;
          if (activeDims.status && cand.status === prev.status) score += WEIGHTS.status * decay;
        }

        // Bonus di copertura precoce nelle prime posizioni
        if (stillCovering) {
          if (activeDims.topic && !seenInOrder.topic.has(cand.topic)) score -= 6;
          if (activeDims.difficulty && !seenInOrder.difficulty.has(cand.difficulty)) score -= 2.5;
          if (activeDims.origin && !seenInOrder.origin.has(cand.origin)) score -= 2;
          if (activeDims.status && !seenInOrder.status.has(cand.status)) score -= 1.2;
        }

        if (score < bestScore - 1e-6) {
          bestScore = score;
          bestIndices = [i];
        } else if (Math.abs(score - bestScore) <= 1e-6) {
          bestIndices.push(i);
        }
      }

      const pickIdx = bestIndices[Math.floor(Math.random() * bestIndices.length)];
      const chosenItem = remaining.splice(pickIdx, 1)[0];
      ordered.push(chosenItem);

      seenInOrder.topic.add(chosenItem.feat.topic);
      seenInOrder.difficulty.add(chosenItem.feat.difficulty);
      seenInOrder.origin.add(chosenItem.feat.origin);
      seenInOrder.status.add(chosenItem.feat.status);
    }

    return ordered;
  }

  /**
   * API principale: dato un pool filtrato, estrae (se limit > 0) e ordina in modo
   * eterogeneo anti-clustering.
   */
  function smartSelectAndShuffle(pool, options) {
    if (!Array.isArray(pool) || pool.length === 0) return [];
    const opts = options || {};
    const limit = Number(opts.limit) || 0;
    const getStatusBucket = opts.getStatusBucket;

    const annotated = pool.map(q => ({ q: q, feat: extractFeatures(q, getStatusBucket) }));
    const selected = selectStratified(annotated, limit);
    const ordered = orderAntiCluster(selected);
    return ordered.map(it => it.q);
  }

  window.QuizShuffle = {
    fisherYates: fisherYates,
    smartSelectAndShuffle: smartSelectAndShuffle
  };
})();
