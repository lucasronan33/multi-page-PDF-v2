/*------------------------------VERIFICAÇÃO DE DEPENDENCIAS------------------------------------------------- */

const { execSync } = require('child_process');
const fs = require('fs');
const { PDFDocument } = require('pdf-lib');
const os = require('os')



// Função para verificar se o Node.js está instalado
function verificarNode() {
    try {
        const versaoNode = execSync('node -v', { stdio: 'pipe' }).toString().trim();
        // console.log(`Node.js está instalado: versão ${versaoNode}`);
        return true;
    } catch (error) {
        // console.error('Node.js não está instalado ou não está no PATH.');
        return false;
    }
}

// Função para verificar se uma biblioteca está instalada
function verificarBiblioteca(nomeBiblioteca) {
    try {
        require.resolve(nomeBiblioteca);
        // console.log(`Biblioteca "${nomeBiblioteca}" está instalada.`);
        return true;
    } catch (error) {
        // console.error(`Biblioteca "${nomeBiblioteca}" não está instalada.`);
        return false;
    }
}

// Função para instalar bibliotecas faltantes
function instalarBiblioteca(nomeBiblioteca) {
    try {
        // console.log(`Instalando biblioteca "${nomeBiblioteca}"...`);
        execSync(`cd ${os.homedir()} npm install ${nomeBiblioteca}`, { stdio: 'inherit' });
        // console.log(`Biblioteca "${nomeBiblioteca}" instalada com sucesso.`);
    } catch (error) {
        // console.error(`Erro ao instalar a biblioteca "${nomeBiblioteca}".`, error);
        process.exit(1); // Finaliza o script em caso de erro na instalação
    }
}

// Lista de bibliotecas necessárias
const bibliotecasNecessarias = ['pdf-lib', 'fs'];

// Verifica Node.js
if (!verificarNode()) {
    // console.error('Por favor, instale o Node.js para executar este script.');
    process.exit(1);
}

// Verifica as bibliotecas e instala as que estão faltando
bibliotecasNecessarias.forEach((biblioteca) => {
    if (!verificarBiblioteca(biblioteca)) {
        instalarBiblioteca(biblioteca);
    }
});

// console.log('Todos os requisitos estão atendidos. Continuando a execução...');

/*--------------------------------------------------------------------------------------- */


// contarPaginasPDF.js
(async () => {
    // Recebe o caminho por argumento
    const caminho = process.argv[2];
    if (!caminho) {
        console.error(JSON.stringify({ erro: "Caminho do PDF não fornecido." }));
        process.exit(1);
    }

    try {
        const fileBuffer = fs.readFileSync(caminho);
        const pdfDoc = await PDFDocument.load(fileBuffer);

        const totalPaginas = pdfDoc.getPageCount();

        const dimensoes = pdfDoc.getPages().map((page, index) => {
            const { width, height } = page.getSize();
            const pagina = 'pagina' + (index + 1)
            // return 
            // pagina: index + 1,
            // largura: width,
            // altura: height,

            return JSON.stringify({ pagina: { largura: width, altura: height } })
                ;
        });
        // console.dir(JSON.stringify(dimensoes, null))


        const resultado = {
            paginas: totalPaginas,
            dimensoes
        };

        console.log(JSON.stringify(resultado));
    } catch (error) {
        console.error(JSON.stringify({ erro: error.message }));
    }
})()
