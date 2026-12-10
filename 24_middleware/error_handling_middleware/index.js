import express from 'express'

const app = express()
const port = 3000

app.get('/', (req,res) => {
    res.send('Welcome to Home page')
})

app.get('/error', (req,res,next)=> {
    const error = new Error('Something went wrong!')
    next(error)
})

app.use((err, req, res, next)=> {
    console.log(err.message)
    res.status(500).json({
        success : false,
        message : err.message
    })
})

app.listen(port, () => {
    console.log(`Server is running on port http://localhost:${port}`)
})