const express = require('express')
const app = express()
const port = 3000

// register the static assest
app.use(express.static('public'))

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

const pizzas = [
  {
    name: "Margherita",
    image: "http://127.0.0.1:3000/img/margherita.webp",
    ingredients: ["pomodoro", "mozzarella"],
  },
  {
    name: "Marinara",
    image: "http://127.0.0.1:3000/img/marinara.jpeg",
    ingredients: ["pomodoro", "aglio", "origano"],
  },
  {
    name: "Diavola",
    image: "http://127.0.0.1:3000/img/diavola.jpeg",
    ingredients: ["pomodoro", "mozzarella", "salame piccante"],
  },
  {
    name: "Bufalina",
    image: "http://127.0.0.1:3000/img/bufalina.jpeg",
    ingredients: ["pomodoro", "mozzarella di bufala"],
  },
  {
    name: "4 formaggi",
    image: "http://127.0.0.1:3000/img/4_formaggi.jpeg",
    ingredients: ["pomodoro", "mozzarella", "gorgonzola", "parmigiano", "ricotta"],
  }

]

// Get pizzas
app.get('/pizzas', (req, res) => {
  res.json(pizzas)
})