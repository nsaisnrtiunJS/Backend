import express from 'express'
import morgan from 'morgan'
import cors from 'cors'
import rateLimit from 'express-rate-limit'

const app = express()
const port = 3005;

app.use(morgan('dev'))
app.use(cors())

const limiter = rateLimit({
    windowMs : 15 * 60 * 1000,
    max : 25,
    message : 'Too many API request, please try again after 15 minutes',
    standardHeaders : true,
    legacyHeaders : false
})

app.use('/', limiter)

app.get('/', (req,res) => {
    res.send(`Hello from third-party middleware`)
})

app.get('/api/data', (req,res) => {
    res.json({msg : 'Sample API response'})
})

app.listen(port, () => {
    console.log(`Server is listing on port http://localhost:${port}`)
})