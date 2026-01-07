const express = require('express')
const app = express()
const dbConnection = require('./config/db')
const userModel = require('./models/user')

// DB connect
dbConnection()

// middlewares
app.set('view engine', 'ejs')
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(express.static('public'))

// custom middleware
app.use((req, res, next) => {
  console.log('this is middleware')
  next()
})

// home
app.get('/', (req, res) => {
  res.render('index')
})

// register page
app.get('/register', (req, res) => {
  res.render('register')
})

// register logic
app.post('/register', async (req, res) => {
  try {
    const { username, email, password } = req.body

    const newUser = await userModel.create({
      username,
      email,
      password
    })

    res.send(newUser)
  } catch (error) {
    res.status(400).send(error.message)
  }
})

// get all users
app.get('/get-users', async (req, res) => {
  try {
    const users = await userModel.find()
    res.send(users)
  } catch (error) {
    res.status(500).send(error.message)
  }
})

/* ======================
   UPDATE USER
   ====================== */
app.get('/update-user', async (req, res) => {
  try {
    const updatedUser = await userModel.findOneAndUpdate(
      { username: 'a' },              // condition
      { email: 'c@c.com' },            // update
      { new: true }                    // return updated doc
    )

    res.send(updatedUser)
  } catch (error) {
    res.status(500).send(error.message)
  }
})

/* ======================
   DELETE USER
   ====================== */
app.get('/delete-user', async (req, res) => {
  try {
    const deletedUser = await userModel.findOneAndDelete({
      username: 'a'
    })

    res.send(deletedUser)
  } catch (error) {
    res.status(500).send(error.message)
  }
})

// server
app.listen(3000, () => {
  console.log('🚀 Server running on port 3000')
})
