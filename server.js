const express = require("express")
var React = require('react')
const path = require('path');
var ReactDOM = require('react-dom');
var bodyParser = require('body-parser')
const PORT = 3000;
let  app = express();
app.use(bodyParser.urlencoded({ limit: "50mb", extended: false, parameterLimit: 50000 }))
app.use(bodyParser.json({limit: '50mb'}));
app.use(express.static(path.join(__dirname, 'dist')));
var server = app.listen(PORT || 3000, function() {
  console.log("listening on port number %d", server.address().port);
});
app.get('/', (req, res) => res.sendFile(path.join(__dirname, 'dist', 'index.html')));