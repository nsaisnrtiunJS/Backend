// In this section we are going to learn about Application Level Middleware 
import express from 'express'

const app = express()
const port = 3001

const appMiddleware = (req,res,next) => {
    console.log(`[${new Date().toLocaleDateString()}] ${req.method} ${req.url}`)
    next()
}

app.use(appMiddleware)

app.use('/admin', (req,res,next)=> {
    console.log(`Admin Section Accessed`)
    next()
})

app.get('/', (req,res) => {
    res.send('Welcome to Home Page')
})

app.get('/about', (req,res) => {
    res.send('Hello from About page')
})

app.get('/admin/dashboard', (req,res) => {
    res.send(`Hello Admin Dashboard`)
})

app.listen(port, () => {
    console.log(`Server is running on port http://localhost:${port}`)
})