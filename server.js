const express = require('express');
const path = require('path');
const app = express();
const port  = 9000
app.use(express.static(path.join(__dirname, 'dist')));

app.get('/', function (req, res) {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});
console.log("app running  at   " + port);
app.listen(9000);