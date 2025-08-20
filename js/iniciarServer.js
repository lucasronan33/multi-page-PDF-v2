const { exec } = require('child_process');
const path = require('path');

function log(msg) {
    let spanLog = document.querySelector('#log');
    spanLog.innerHTML += `<br>${msg}`
}
document.addEventListener('DOMContentLoaded', () => {

    const serverPath = path.join(__dirname + '/node/server.js');
    log(serverPath)
    exec(`node "${serverPath}"`, (err) => {
        if (err) {
            alert("Erro ao iniciar servidor Node:", err);
            log("Erro ao iniciar servidor Node:", err);
            let tentativasIniciarServer = 0
            let limparTentativas = false

            if (tentativasIniciarServer <= 3) {
                tentativasIniciarServer++
                exec(`node "${serverPath}"`, (err) => {
                    if (err) {
                        alert(`Erro ao iniciar servidor Node: ${err.message}`);
                        log(`Erro ao iniciar servidor Node: ${err.message}`);
                    } else {
                        return limparTentativas = true
                    }
                    if (limparTentativas) tentativasIniciarServer = 0
                })
            }

            if (tentativasIniciarServer > 3) {
                alert(`Tentativas de iniciar esgotadas
                Tentativas: ${tentativasIniciarServer}
                
                Inicie o servidor manualmente`)
                log(`Tentativas de iniciar esgotadas
                Tentativas: ${tentativasIniciarServer}
                
                Inicie o servidor manualmente`)
            } else {
                alert("Servidor Node iniciado.");
                log("Servidor Node iniciado.");
            }
        }
    })
})