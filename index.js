const express = require('express')
const mongoose = require('mongoose');
const Product = require('./models/product.model.js')
const productRoute = require('./routes/product.route.js')

const app = express()
// node doesn't work with jsons directly, this middleware helps in posting json 
app.use(express.json());
app.use(express.urlencoded({extended: false}));

// routes
app.use("/api/products", productRoute)


  
app.get('/', (req,res) => {
  res.send("Hello from node API changed");
});













mongoose.connect('mongodb+srv://126003013_db_admin:xQsyTkKnoi7AxEvE@backenddb.jsjecul.mongodb.net/Node-API?retryWrites=true&w=majority&appName=BackendDbw')
  .then(() => {
    console.log('Connected to db!');
    app.listen(3000, () => {
    console.log("Server is running on port 3000");
    });
  })
  .catch(() => {
    console.log("connection failed!")
  });

