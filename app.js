// Importar Express
const express = require('express');
const app = express();
const port = 9000;

// Middleware para parsear JSON
app.use(express.json());

// Rutas básicas
app.get('/', (req, res) => {
  res.send('¡Bienvenido a mi API!');
});

app.get('/clientes', (req, res) => {
  res.send('Lista de clientes');
});

app.get('/productos', (req, res) => {
  res.send('Lista de productos');
});

// Servidor escuchando
app.listen(port, () => {
  console.log(`Servidor corriendo en http://localhost:${port}`);
});