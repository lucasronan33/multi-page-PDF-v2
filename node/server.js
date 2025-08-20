// node/server.js
const express = require('express');
const fs = require('fs');
const { PDFDocument } = require('pdf-lib');
const cors = require('cors');
const path = require('path')

const app = express();
const PORT = 4000;

const diretorioRaiz = path.join(__dirname, '../')
app.use(cors());
app.use(express.json());
// Configurar diretórios para arquivos estáticos
app.use(express.static(diretorioRaiz)); // Para CSS e scripts
app.use("/img", express.static(path.join(diretorioRaiz, '/img'))); // Para imagens
app.use("/fonts", express.static(path.join(diretorioRaiz, '/fonts'))); // Para fontes
app.use("/src", express.static(path.join(diretorioRaiz, '/src'))); // Para recursos

app.get("/", (req, res) => {
    console.log('rota acessada')
    res.sendFile(path.join(diretorioRaiz, "index.html"));
});
console.log(diretorioRaiz)

let dataJSON
app.post('/analisar-pdf', async (req, res) => {
    try {
        const { caminho } = req.body;
        const buffer = fs.readFileSync(caminho);
        const pdf = await PDFDocument.load(buffer);
        const paginas = pdf.getPageCount();
        const dimensoes = pdf.getPages().map((p, i) => {
            const { width, height } = p.getSize();
            return { pagina: i + 1, largura: width, altura: height };
        });

        dataJSON = { paginas, dimensoes }
        res.json({ paginas, dimensoes });
    } catch (err) {
        res.status(500).json({ erro: err.message });
    }
});
app.get('/analisar-pdf', (req, res) => {
    if (!dataJSON) {
        console.log('/analisar-pdf acessado')
        res.status(404).json({ erro: "Nenhum PDF analisado." });
        return
    } else {
        const { paginas, dimensoes } = dataJSON
        res.json({ paginas, dimensoes })
    }
})
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
module.exports = app