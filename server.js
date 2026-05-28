const express = require('express')
const app = express()
const port = 3000

// Start the server lsitener
app.listen(port, () => {
  console.log(`Server listenting http://localhost:${port}`);

})

// Define your routes here
app.get('/', (req, res) => {

  res.json({
    message: "Welcome to My Express Pizzeria API Server"
  })

})