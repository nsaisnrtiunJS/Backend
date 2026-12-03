import express from 'express'
// import home from './pages/home.js'
// import login from './pages/login.js'
// import submit from './pages/submit.js'
import path from 'path'
import { fileURLToPath } from 'url'


const app = express()
const PORT = 3000

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const filepath = path.resolve()  // this is use for see 404 page implementation


// Link css file using 
app.use(express.static('public'))


app.get('/', (req,res) =>{
    // res.send(home())
    // OR
    // res.sendFile(path.join(__dirname, 'pages', 'home.html'))  // using this html file will be linked
    // OR 
    console.log(filepath)
    // res.sendFile(filepath + '/pages/home.html')
    res.sendFile(filepath + '/index.html')
})

app.get('/login', (req,res) => {
    // res.send(login())
    // OR 
    res.sendFile(path.join(__dirname, 'pages', 'login.html'))// using this html file will be linked
})

app.post('/submit', (req,res) => {
    // res.send(submit())
    // OR 
    res.sendFile(path.join(__dirname, 'pages', 'submit.html')) // using this html file will be linked
})

// Here 404 page code status implementation
app.use((req,res) => {
    res.status(404).sendFile(filepath + '/pages/404.html')
})

app.listen(PORT, () => {
    console.log(`Server is running on port http://localhost:${PORT}`)
})

