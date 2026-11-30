@echo off
rem Liga o Devocional no Lar (app + IA) e grava o que aconteceu em servidor.log
cd /d "%~dp0.."
echo [%date% %time%] iniciando > servidor.log
where node >> servidor.log 2>&1
node -v >> servidor.log 2>&1
node scripts\servidor.mjs >> servidor.log 2>&1
echo [%date% %time%] encerrou com codigo %errorlevel% >> servidor.log
