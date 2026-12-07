// In this section we are going to learn about Router Middleware
import express from 'express'
import userRoute from './route/users.js'

const app = express()
const port = 3003

app.use((req,res,next) => {
    console.log(`Url : ${req.url}`)
    next()
})

app.use('/users', userRoute)

// Creating custom middleware 
// const customMiddlewareQuery = (req,res,next) => {
//     console.log(`Query : ${req.query.age}`)
//     next();
// }


app.get('/', (req,res) => {
    res.send('<h1>Hello, Home</h1>')
})

// app.get('/login', customMiddlewareQuery, (req,res) => {
//     res.send('<h1>Login Page</h1>')
// })

// app.get('/users', customMiddlewareQuery, (req,res) => {
//     res.send('<h1>Hello, Users</h1>')
// })

// app.get('/products', (req,res) => {
//     res.send('<h1>Products Page</h1>')
// })

app.listen(port, () => {
    console.log(`Server is listing on port http://localhost:${port}`)
})