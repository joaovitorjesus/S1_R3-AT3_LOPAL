const express = require('express');
const app = express();
const PORT = 8082;

app.listen(PORT, () => {
    console.log(` Servidor de Produtos iniciado na porta ${PORT}`);
});