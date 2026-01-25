const express = require('express');
require('dotenv').config(); //load biến môi trường từ file .env
const webRoutes = require('./routes/web'); //mapping đến đúng biến webRoutes
const configViewEngine = require('./config/viewEngine');
const db =  require('./config/database');

//Test database connection
db.query('SELECT * FROM Users', function(err, results) {
  if(err) {
    console.error('Lỗi khi truy vấn cơ sở dữ liệu:', err);
    return;
  }
  console.log('Kết quả truy vấn:', results); 
});

const app = express()
const port = process.env.PORT || 3000;
const hostname = process.env.HOST_NAME || 'localhost';

configViewEngine(app);

//Use web routes
app.use('/api', webRoutes); //Thêm đường dẫn /api vào trước tất cả các route được khai báo trong webRoutes



//Start server
app.listen(port, hostname, () => {
  console.log(`Example app listening on port ${port}`)
  console.log(`Hostname: ${hostname}`)
})
