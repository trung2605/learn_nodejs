const express = require('express');
require('dotenv').config(); //load biến môi trường từ file .env
const webRoutes = require('./routes/web'); //mapping đến đúng biến webRoutes
const configViewEngine = require('./config/viewEngine');

const app = express()
const port = process.env.PORT || 3000;
const hostname = process.env.HOST_NAME || 'localhost';

configViewEngine(app);

//Use web routes
app.use('/api', webRoutes); //Thêm đường dẫn /api vào trước tất cả các route được khai báo trong webRoutes

app.listen(port, hostname, () => {
  console.log(`Example app listening on port ${port}`)
  console.log(`Hostname: ${hostname}`)
})
