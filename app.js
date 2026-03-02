// server.js
const express = require('express');
const Arm = require('./arms');
const app = express();
const PORT = 3000;
const armInstance = new Arm();
app.set('view engine', 'ejs');
app.use(express.json());
app.use(express.urlencoded({ extended: false }))

// Routes
app.get('/', async (req, res) => {
  

    res.render("home")
 });

app.get('/catalogue', (req, res) => {
  const arms = armInstance.getAllArms();
  res.render("catalogue", {arms})
 });

 app.get('/add', (req, res) => {
    res.render("add")
 });

 app.post('/add', (req, res) => {
  const arms = armInstance.getAllArms();
   // Find largest id
  const maxId = arms.length > 0
    ? Math.max(...arms.map(arm => arm.id || 0))
    : 0;
  
  var newArm = {
    id: maxId + 1,   
    Make: req.body.make,
    Model: req.body.model,
    price: parseInt(req.body.price)
  };

  armInstance.addNewArm(newArm);

  res.redirect('/catalogue');
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});