document.addEventListener('DOMContentLoaded', () => {

    function log(msg) {
        let spanLog = document.querySelector('#log');
        spanLog.innerHTML += `<br>${msg}`
    }

    try {
        // Carrega o script JSX
        const cs = new CSInterface(); // ← Correto: instância separada

        document.getElementById('btnEscolher').addEventListener('click', () => {
            // Carrega o arquivo JSX antes de chamar a função
            const caminhoJSX = cs.getSystemPath(SystemPath.EXTENSION) + "/jsx/selecionarArquivo.jsx";
            cs.evalScript(`$.evalFile("${caminhoJSX}")`, () => {
                // Só agora chamamos a função
                cs.evalScript('selecionarArquivo()', (res) => {
                    try {
                        // log('res: ' + res);
                        const dados = JSON.parse(res);
                        if (!dados.erro) {
                            document.getElementById('filePath').value = dados.caminho;
                            document.getElementById('fileName').value = dados.nome.replace('.pdf', ''); // Remove a extensão

                            const btnContar = document.querySelector('#btnContar')
                            btnContar.click()
                        } else {
                            alert(dados.erro);
                        }
                    } catch (e) {
                        log(e);
                    }
                });
            });

        });
    } catch (error) {
        log(error);

    }

})