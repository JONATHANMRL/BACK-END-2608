
require('dotenv').config();

const express = require('express');
const path = require('path');
const app = express();


app.use(express.static(path.join(__dirname,`private`)));


app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'src', 'views'));


const mainRouter = require('./src/routes/main.routes');
const productosRouter = require('./src/routes/productos.router');

app.use('/', mainRouter);               
app.use('/productos', productosRouter);

// Puerto
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en: http://localhost:${PORT}`);
});
