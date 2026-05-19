const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// Rota POST para receber o nome e retornar a saudação
app.post('/saudacao', (req, res) => {
    const nome = req.body.nome;
    res.json({
        mensagem: `Olá ${nome}!`
    });
});

// Servidor a escutar na porta 3000
app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000");
});