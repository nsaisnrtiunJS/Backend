import express from 'express'

const app = express()
const port = 3003

app.use(express.json())
app.use(express.urlencoded({extended : true}))
app.use(express.static('public'))

app.post('/api/user', (req,res) => {
    console.log(`JSON Body: `, req.body)
    res.json({msg : 'JSON Data Received', data : req.body})
})

app.post('/register', (req,res) => {
    console.log(`Form Body: `, req.body)
    res.send(`Thanks, ${req.body.username}! Your form submitted`)
})

app.get('/', (req,res) => {
    res.send(`Hello user from expressJS`)
})

app.listen(port, () => {
    console.log(`Server is listing on port http://localhost:${port}`)
})