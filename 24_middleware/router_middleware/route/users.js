import express from 'express'

const app = express()

app.use((req,res,next) => {
    console.log(`Method : ${req.method}`)
    next()
})

app.get('/', (req,res) => {
    res.send('<h1>Hello, Home page</h1>')
})

app.get('/profile', (req,res) => {
    res.send('<h1>Hello, Profile page</h1>')
})

export default app;