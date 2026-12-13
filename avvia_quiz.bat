@echo off
setlocal EnableDelayedExpansion
cd /d "%~dp0"
title Quiz Interattivo - Launcher Sicuro

echo ====================================================================
echo   QUIZ INTERATTIVO - PIATTAFORMA MODULARE MULTI-CORSO
echo ====================================================================
echo.

REM Individua interprete Python (preferenza py -3, fallback python)
set "PY_CMD="
where py >nul 2>&1
if %errorlevel%==0 (
    py -3 --version >nul 2>&1
    if !errorlevel!==0 set "PY_CMD=py -3"
)
if not defined PY_CMD (
    where python >nul 2>&1
    if %errorlevel%==0 (
        python --version >nul 2>&1
        if !errorlevel!==0 set "PY_CMD=python"
    )
)
if not defined PY_CMD (
    echo [ERRORE] Python 3 non trovato nel PATH. Installa Python 3 e riprova.
    pause
    exit /b 1
)

REM Aggiornamento upstream solo se richiesto esplicitamente con --update
set "LAN_FLAG="
for %%A in (%*) do (
    if /I "%%~A"=="--update" (
        echo [*] Verifica aggiornamenti upstream (modalita sicura)...
        %PY_CMD% "%~dp0sync_upstream.py" --dry-run
        set /p "DO_UPD=Vuoi applicare gli aggiornamenti upstream? [s/N]: "
        if /I "!DO_UPD!"=="s" (
            %PY_CMD% "%~dp0sync_upstream.py" --yes
            if errorlevel 1 (
                echo [ERRORE] Sincronizzazione upstream fallita.
                pause
                exit /b 1
            )
        )
    )
    if /I "%%~A"=="--lan" set "LAN_FLAG=--lan"
)

REM Trova una porta libera a partire da 8000
for /f "usebackq delims=" %%P in (`%PY_CMD% -c "import socket; s=None; [print(p) or exit(0) for p in range(8000,8021) if (lambda port: (sock:=socket.socket(), sock.bind(('127.0.0.1',port)), sock.close(), True)[-1] if True else False)(p)]" 2^>nul`) do set "QUIZ_PORT=%%P"
if not defined QUIZ_PORT (
    for /f "usebackq delims=" %%P in (`%PY_CMD% -c "import socket; s=socket.socket(); s.bind(('127.0.0.1',0)); print(s.getsockname()[1]); s.close()"`) do set "QUIZ_PORT=%%P"
)
if not defined QUIZ_PORT set "QUIZ_PORT=8000"

echo [*] Avvio server statico sicuro su http://127.0.0.1:%QUIZ_PORT% ...
start "" "http://127.0.0.1:%QUIZ_PORT%"
%PY_CMD% "%~dp0server.py" --port %QUIZ_PORT% %LAN_FLAG%
if errorlevel 1 (
    echo.
    echo [ERRORE] Il server si e arrestato con un errore.
    pause
    exit /b 1
)
endlocal
