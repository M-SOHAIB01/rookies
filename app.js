const express = require('express')
const path = require('path')

const app = express()
const port = 3000

// Set EJS as view engine
app.set('view engine', 'ejs')

// Set views folder
app.set('views', path.join(__dirname, 'views'))

// Serve static files
app.use(express.static(path.join(__dirname, 'public')))

app.get('/', (req, res) => {
  res.render('home')   // no need to write .ejs
})

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`)
})
