@echo off
rem Avvia genera_sitemap.py e mostra report, esito ed eventuali errori
setlocal
rem Console in UTF-8, cosi' le lettere accentate del report si leggono bene
chcp 65001 >nul
cd /d "%~dp0.."
set "PYTHONUTF8=1"
set "LOG=%TEMP%\genera_sitemap_%RANDOM%.log"

echo ==========================================
echo  FORMAZIONE DIGITALE - Genera sitemap
echo ==========================================
echo Cartella: %CD%
echo.

rem Cerca Python: prima "python", poi il launcher "py"
set "PY=python"
%PY% --version >nul 2>&1
if errorlevel 1 set "PY=py"
%PY% --version >nul 2>&1
if errorlevel 1 goto NOPYTHON

rem Esegue lo script e raccoglie tutto l'output, errori compresi
%PY% scripts\genera_sitemap.py > "%LOG%" 2>&1
set "CODICE=%ERRORLEVEL%"

echo --- Report ---
type "%LOG%"
echo.

if not "%CODICE%"=="0" goto ERRORE
findstr /c:"ATTENZIONE" "%LOG%" >nul
if not errorlevel 1 goto AVVISI

echo ESITO: OK
goto FINE

:AVVISI
echo ESITO: COMPLETATO CON AVVISI - leggi le righe ATTENZIONE nel report
goto FINE

:ERRORE
echo ESITO: ERRORE - codice %CODICE%, il messaggio completo e' nel report qui sopra
goto FINE

:NOPYTHON
set "CODICE=1"
echo ESITO: ERRORE - Python non trovato. Installalo o aggiungilo al PATH.

:FINE
if exist "%LOG%" del "%LOG%"
echo.
echo Premi un tasto per chiudere...
pause >nul
exit /b %CODICE%
