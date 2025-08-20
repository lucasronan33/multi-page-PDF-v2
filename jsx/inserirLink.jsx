// #target illustrator
// #targetengine main
function inserirLink(arquivoSelecionado, arrayPg) {
    try {
        if (!arquivoSelecionado) {
            alert('Selecione um arquivo primeiro.');
            return;
        }


        var doc = app.activeDocument;

        // Extraindo valores das páginas
        // var labelpgInicio = parseInt(pgInicio, 10);
        // var labelpgFinal = parseInt(pgFim, 10);

        // Verificando se os valores de páginas são números válidos
        // if (isNaN(labelpgInicio) || isNaN(labelpgFinal) || labelpgInicio > labelpgFinal) {
        //     alert("Insira um intervalo válido de páginas.");
        //     return;
        // }

        var paginasInseridas = 0
        var posicaoInicial = 0
        for (var pagina = 0; pagina < arrayPg.length; pagina++) {

            app.preferences.setIntegerPreference("plugin/PDFImport/PageNumber", arrayPg[pagina]);

            var newPlaced = doc.placedItems.add();

            newPlaced.file = new File(arquivoSelecionado); // Caminho do arquivoSelecionado;

            newPlaced.left = posicaoInicial + 50;
            paginasInseridas++
            posicaoInicial = newPlaced.left + newPlaced.width

        }
        alert(paginasInseridas + ' paginas inseridas')
        // window.close()
    } catch (error) {
        // $.writeIn(error)
        alert(error)
    }
}
// $.global.inserirLink = inserirLink

// inserirLink("Z:/E/e/e.pdf", 1, 1)
