import express from 'express'

const app = express()
const port = 3002

app.use(express.json())

app.get('/', (req,res) => {
    res.send(`Hello Home page from expressJS`)
})

app.get('/about', (req,res) => {
    res.send('Hello About page from expressJS')
})

app.get('/search', (req,res) => {
    const {item} = req.query;
    res.send(`You search for : ${item}`)
})

app.post('/users', (req,res) => {
    const {name, email} = req.body
    res.send(`Your name : ${name} with email : ${email}`)
})

app.listen(port, () => {
    console.log(`Server is running on port http://localhost:3002`)
})