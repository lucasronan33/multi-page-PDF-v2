
document.addEventListener('DOMContentLoaded', () => {

    function log(msg) {
        let spanLog = document.querySelector('#log');
        spanLog.innerHTML += `<br>${msg}`
    }

    try {
        // Carrega o script JSX
        const cs = new CSInterface(); // ← Correto: instância separada

        document.getElementById('btnInserir').addEventListener('click', () => {

            // TRATAMENTO DAS CHECKBOX
            let arrayInputpaginas = document.getElementsByClassName('inputPagina')
            const contadorInputTrue = []
            for (const obj of arrayInputpaginas) {
                if (obj.checked === true) {
                    contadorInputTrue.push(parseInt(obj.id))
                }
            }
            // log(contadorInputTrue)

            // --------------------------------------------------

            // Carrega o arquivo JSX antes de chamar a função
            const caminhoJSX = cs.getSystemPath(SystemPath.EXTENSION) + "/jsx/inserirLink.jsx";
            cs.evalScript(`$.evalFile("${caminhoJSX}")`, () => {

                const caminhoArquivo = document.querySelector('#filePath').value.replace(/\\/g, '\\\\').replace(/"/g, '\\"')
                // log(caminhoArquivo)
                // Só agora chamamos a função
                cs.evalScript(`inserirLink("${caminhoArquivo}", [${contadorInputTrue}])`, (res) => {
                    // alert(`inserirLink("${caminhoArquivo}", [${contadorInputTrue}])`)
                    // alert(res)
                    // log(res)
                });
            });
        });
    } catch (error) {
        log(error);

    }

})