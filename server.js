const express = require('express');
const app = express();
const port = 3000;

//definir o caminho
const path = require('path');

//informar onde os arquivos estáticos estão
app.use(express.static('public'));

//conectar ao banco de dados
const db = require('./db');

//rota
//http://localhost:3000/
app.get('/', (req, res) =>{
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/usuarios', (req, res) =>{
    res.sendFile(path.join(__dirname, 'public', 'usuarios.html'));
});


const apiRoutes = require('./routes/api.js');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/users', apiRoutes);

app.listen(port, () =>{
    console.log("Servidor funcionando!");
});