' Desktop shortcut target: runs scripts/start-local.sh in WSL without a console window.
CreateObject("WScript.Shell").Run "wsl.exe -d Ubuntu-22.04 --cd ~ -e bash -lc ""~/projects/michi/scripts/start-local.sh""", 0, False
