const express = require('express');
const app = express();
const PORT = 8083; 


app.listen(PORT, () => {
    console.log(` Servidor de Usuários iniciado na porta ${PORT}`);
});
