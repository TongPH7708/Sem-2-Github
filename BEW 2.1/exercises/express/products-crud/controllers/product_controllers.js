let products = [
  { id: 101, name: "Wireless Mouse", price: 79.9, stock: 25 },
  { id: 102, name: "Mechanical Keyboard", price: 199.0, stock: 10 },
  { id: 103, name: "USB-C Hub", price: 59.5, stock: 0 },
];

exports.getAllProducts = (req, res) => {
  res.json(products);
};

exports.getProductById = (req, res) => {
  const productId = req.params.id;
  const product = products.find((p) => p.id == productId);
  res.json(product);
};

exports.addNewProduct = (req, res) => {
  const newProduct = req.body;
  products.push(newProduct);
  res.status(201).json(products);
}; //pls I want sleep

exports.updateProduct = (res, req) => {
  const productId = req.params.id; //Comes from request url
  const product = products.find((p) => p.id == productId); //Find the product that matches the ID and assigns it to a new variable
  if (!product) {
    return res.status(404).json({ message: "Product Not Found" });
  }//If no such product, return 404

  const { name, price, stock } = req.body;//Destructuring

  //Replace the value of what exists in the body
  if (name !== undefined) product.name = name;
  if (price !== undefined) product.price = price;
  if (stock !== undefined) product.stock = stock;

  res.json(product)
};

exports.deleteProduct = (req, res) => {
  const productId = req.params.id;
  const index = products.findIndex((p) => p > id == productId);
  if (index === -1) {
    return res.status(404).json({ message: "Product Not Found" });
  }
  const deleteProduct = products.splice(index, 1)[0]; // .splice modifies existing array by replacing whatever is at the specified index in
  //this case, instead of replacing, it is removing one item starting from the index specified. You get the index from line 42.
  //After you splice and delete it, use splice and [0] and pass it back as a new variable, see this at start of line 47 -> deletedProducts
  res.json({ Message: "Product deleted", deletedProduct: deleteProduct, newProducts: products}); // Outputs three items: the message, the 
  // deleted product that was retained, and also the new array of products after deletion
};

//I JUST WANNA SLEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEP
/*nghh*/