' Devocional no Lar - liga o app e a IA sem precisar do VS Code.
' Dois cliques: abre o app no navegador. O programa fica ligado em segundo plano
' (sem janela) ate desligar o computador. O que acontece fica em servidor.log.
Set sh = CreateObject("WScript.Shell")
sh.Run """E:\Projetos 2026\devocional-no-lar\scripts\iniciar.bat""", 0, False
