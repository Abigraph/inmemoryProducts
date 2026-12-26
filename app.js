const express = require('express');
const app = express();
const port = 3000;

//middleware
app.use(express.json());


//products storage
const products = []

app.get('/', (req, res) => {
  res.send('Welcome to the Product API');
});

//create product
app.post('/api/create', (req, res) => {
  const {name, price, brand, quantity, category, supplier,id} = req.body;
  if (products.find(p => p.id === id)) {
    return res.status(400).send('Product with same id already exists');
  }
  if (!name || !price || !brand || !quantity || !category || !supplier || !id) {
    return res.status(400).send('All fields are required');
  }
  products.push({id, name, price, brand, quantity, category, supplier});
  res.status(201).send('Product created');
});

//get all products
app.get('/api/products', (req, res) => {
  res.json(products);
});

//get product by id
app.get('/api/products/:id', (req, res) => {
  const id = req.params.id;
  const product = products.find(p => p.id === id);
  if (!product) {
    return res.status(404).send('Product not found');
  }
  res.json(product);
});

//update product by id
app.put('/api/products/:id', (req, res) => {
  const id = req.params.id;
  const product = products.find(p => p.id === id);
  if (!product) {
    return res.status(404).send('Product not found');
  }
  Object.assign(product, req.body);
  res.send('Product updated');
});

//delete product by id
app.delete('/api/products/:id', (req, res) => {
  const id = req.params.id;
  const product = products.find(p => p.id === id);
  if (!product) {
    return res.status(404).send('Product not found');
  }
  products.splice(products.indexOf(product), 1);
  res.send('Product deleted');
});

app.listen(port, () => {
  console.log(`Server is running on ${port}`);
});