import express from 'express'
import {add,sub,mul} from './math.js'

const app = express()
const port = 3002

app.get('/', (req,res) => {
    res.send('<h1>Welcome Home expressJS</h1>')
    console.log(add(2,3))
    console.log(sub(5,2))
    console.log(mul(2,3))
})

app.get('/about', (req,res) => {
    res.send('<h1>Hello About expressJS</h1>')
})

app.get('/profile', (req,res) => {
    res.send('<h1>Hello Profile expressJS</h1>')
})

app.listen(port, () => {
    console.log(`Server is running on port http://localhost:3002`)
})