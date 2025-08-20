function selecionarArquivo() {
    try {
        var arquivo = File.openDialog("Selecione um arquivo PDF", "*.pdf");
        if (!arquivo) {
            return '{"erro": "Nenhum arquivo selecionado."}';
        }

        var caminho = decodeURI(arquivo.fsName);
        var nome = decodeURI(arquivo.name);
        // var paginas = 1;

        // try {
        //     var doc = app.open(arquivo);
        //     paginas = doc.artboards.length;
        //     doc.close(SaveOptions.DONOTSAVECHANGES);
        // } catch (e) {
        //     paginas = 1;
        // }

        var dadosJSON = '{' +
            '"caminho": "' + caminho.replace(/\\/g, '\\\\') + '",' +
            '"nome": "' + nome + '"' +
            '}';
        return dadosJSON;

    } catch (erroGeral) {
        return '{"erro": "Erro ao selecionar o arquivo: ' + erroGeral.toString().replace(/"/g, '\\"') + '"}';
    }
}
