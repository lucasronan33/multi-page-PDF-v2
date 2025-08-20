document.addEventListener('DOMContentLoaded', () => {

    function log(msg) {
        let spanLog = document.querySelector('#log');
        spanLog.innerHTML += `<br>${msg}`
    }

    const filePath = document.querySelector('#filePath')
    const fileName = document.querySelector('#fileName')
    filePath.addEventListener('input', (e) => {

        const posicaoUltimaBarra = filePath.value.lastIndexOf('\\')
        const posicaoExtensaoArquivo = filePath.value.lastIndexOf('.')

        const nomeArquivo = filePath.value.slice(posicaoUltimaBarra + 1, posicaoExtensaoArquivo)
        // console.log('nomeArquivo: ' + nomeArquivo)

        posicaoExtensaoArquivo !== -1 ? fileName.value = nomeArquivo : {}

    })

    document.getElementById('btnCopiarNome').addEventListener('click', () => {
        const nome = document.getElementById('fileName').value;
        copiarTexto(nome)
    });

    document.getElementById('btnCopiarCaminho').addEventListener('click', () => {
        const caminho = document.getElementById('filePath').value;
        copiarTexto(`"${caminho.replace('C:\\Junkeseschiestl ', '')}"`)
    });

});


function copiarTexto(texto) {
    const tempInput = document.createElement('textarea');
    tempInput.value = texto;
    document.body.appendChild(tempInput);
    tempInput.select();
    try {
        document.execCommand('copy');
    } catch (err) {
        alert('Erro ao copiar texto: ' + err);
    }
    document.body.removeChild(tempInput);
}
