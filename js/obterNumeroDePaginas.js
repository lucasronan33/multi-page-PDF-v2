document.addEventListener('DOMContentLoaded', () => {
    function log(msg) {
        let spanLog = document.querySelector('#log');
        spanLog.innerHTML += `<br> <br>${msg}`
    }

    const { exec } = require('child_process');
    const path = require('path');

    document.querySelector('#btnContar').addEventListener('click', () => {
        const caminhoPDF = document.querySelector('#filePath').value;
        const fieldsetPage = document.querySelector('.fieldsetPage')
        console.log(fieldsetPage)
        // log('caminhoPDF: ' + caminhoPDF)

        const scriptPath = path.join(__dirname, '/node/obterPaginas.js');
        // log('scriptPath: ' + scriptPath)
        // log(`node "${scriptPath}" "${caminhoPDF}"`)
        exec(`node "${scriptPath}" "${caminhoPDF}"`, (err, stdout, stderr) => {
            if (err) {
                log(err)
                alert("Erro ao executar script Node:" + err);
                return;
            }

            try {
                const resultado = JSON.parse(stdout);
                if (resultado.erro) {
                    alert("Erro: " + resultado.erro);
                    log("Erro: " + resultado.erro);
                    return;
                }

                alert("Total de páginas:" + resultado.paginas);
                // alert("Dimensões:" + JSON.stringify(resultado.dimensoes));
                // log("Dimensões:" + JSON.stringify(resultado.dimensoes));


                criarEstruturaCheckbox(fieldsetPage, parseInt(resultado.paginas))


                // Exemplo: preencher inputs
                // document.getElementById('pageEnd').value = resultado.paginas;

            } catch (e) {
                alert("Erro ao interpretar resultado:" + e);
                log("Erro ao interpretar resultado:" + e);
            }
        });





        // fetch('http://localhost:4000/analisar-pdf', {
        //     method: 'POST',
        //     headers: { 'Content-Type': 'application/json' },
        //     body: JSON.stringify({ caminho: caminhoPDF })
        // })
        //     .then(res => res.json())
        //     .then(dados => {
        //         alert("Dados recebidos:" + dados);
        //         log("Dados recebidos:" + dados);
        //         // Atualizar campos com dados.paginas ou dados.dimensoes

        //         alert("dados JSON: " + JSON.parse(localStorage.getItem('dataJSON')))
        //     })
        //     .catch(err => {
        //         alert("Erro ao comunicar com servidor:" + err);
        //         log("Erro ao comunicar com servidor:" + err);
        //     });

    });


})


function criarElemento(quantidade, parent, tag, atributos, textcontent) {

    let elemento1
    for (let i = 0; i < quantidade; i++) {

        const elemento = document.createElement(tag)
        for (let key in atributos) {
            elemento.setAttribute(key, atributos[key])
        }
        if (textcontent) elemento.textContent = textcontent

        parent.append(elemento)
        // console.log(elemento)
        elemento1 = elemento
    }
    console.log(elemento1)
    return elemento1
}




function criarEstruturaCheckbox(verificacao, quantidadeCheckbox) {
    // VERIFICA SE JA EXISTE A ESTRUTURA
    if (verificacao) console.log('removido: ', verificacao.remove())
    // ---------------------------------//
    const btnContar = document.querySelector('#btnContar')
    // const fieldset = criarElemento(1, null, 'fieldset', { class: 'fieldsetPage' })
    const fieldset = document.createElement('div')
    fieldset.classList = 'fieldsetPage'
    btnContar.parentElement.insertBefore(fieldset, btnContar)
    const legend = criarElemento(1, fieldset, 'legend', {}, 'Inserir páginas')


    const divPage = criarElemento(1, fieldset, 'div', { class: 'divPage' })
    // console.log(fieldset)

    const divChkSelectAll = criarElemento(1, divPage, 'div', { class: 'divSelectAll' })
    const chkSelectAll = criarElemento(1, divChkSelectAll, 'input', { type: 'checkbox', name: 'chkSelectAll', class: 'chkSelectAll' })
    const lblChkSelectAll = criarElemento(1, divChkSelectAll, 'label', { for: 'chkSelectAll' }, 'Selecionar tudo')

    const divCheckboxPaginas = criarElemento(1, divPage, 'div', { class: 'divCheckboxPaginas' })

    const chkPaginas = criarElemento(quantidadeCheckbox, divCheckboxPaginas, 'div', { class: 'chkPaginas' })

    const arrayDivCheckbox = divCheckboxPaginas.querySelectorAll('.chkPaginas')
    for (let i = 0; i < arrayDivCheckbox.length; i++) {
        const inputCheckbox = criarElemento(1, arrayDivCheckbox[i], 'input', { type: 'checkbox', class: 'inputPagina', name: `pagina${i + 1}`, id: i + 1 })
        const labelCheckbox = criarElemento(1, arrayDivCheckbox[i], 'label', { for: `pagina${i + 1}` }, `Página ${i + 1}`)
        // console.log(inputCheckbox)
        // console.log(i)
    }
    adicionarListeners()


}

function adicionarListeners() {
    const chkSelectAll = document.querySelector('.chkSelectAll')
    let arrayInputpaginas = document.getElementsByClassName('inputPagina')

    function selectAllCheckbox(valor) {
        for (const object of arrayInputpaginas) {
            object.checked = valor
        }
        if (valor === false) {
            contadorInputTrue = []
        } else {
            contadorInputTrue = []
            for (let i = 0; i < arrayInputpaginas.length; i++) {
                contadorInputTrue.push(i + 1)
                console.log(contadorInputTrue)
            }
        }
    }

    let contadorInputTrue = []

    chkSelectAll.addEventListener('click', (e) => {
        if (e.target.checked === true) {
            selectAllCheckbox(true)
        } else {
            selectAllCheckbox(false)
        }
    })

    for (const object of arrayInputpaginas) {

        object.addEventListener('change', () => {
            // console.log(object.checked)
            if (object.checked === false) {
                chkSelectAll.checked = false
                if (contadorInputTrue.includes(parseInt(object.id))) {
                    posicaoArray = contadorInputTrue.indexOf(parseInt(object.id))
                    console.log(contadorInputTrue.indexOf(parseInt(object.id)))
                    contadorInputTrue.splice(posicaoArray, 1)
                    console.log(contadorInputTrue)
                }
            }
            if (object.checked === true) {
                contadorInputTrue.push(parseInt(object.id))
                // console.log(object.id)
                console.log(contadorInputTrue)

                if (contadorInputTrue.length === arrayInputpaginas.length) chkSelectAll.checked = true
            }
        })
    }

}

