import express from 'express'

const app = express()
const port = 3000

// Set EJS as template engine 
app.set('view engine', 'ejs')

// Define a simple route 
// app.get('/', (req,res) => {
//     res.render('index', {title : 'Hello from EJS', description : 'This is EJS engine and it is fav topic.'})
// })

// Define a dynamic route 
app.get('/user/:username', (req,res) => {
    const username = req.params.username
    res.render('index', {title : 'Hello from EJS engine', description : `Hello, ${username}`})
})

app.listen(port, () => {
    console.log(`Server is listing on port http://localhost:${port}`)
})