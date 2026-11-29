import express from 'express'
const app = express()
const PORT = 3002

app.get('/', (req,res) => {
    res.send('Hello world! Welcome to expressJS')
})

app.get('/about', (req,res) => {
    res.send('This is an About page')
})

app.get('/products', (req,res) => {
    res.send('This is a Product page')
})

app.listen(PORT, () => {
    console.log(`Server is listing on http://localhost:${PORT}`)
})