import express from 'express'

const app = express()
const port = 3002

app.use(express.json())

const users = [
    {id : 1, name : "John", age : 21},
    {id : 2, name : "Harry", age : 35},
    {id : 3, name : "Sharafat", age : 40}
]

app.get('/users',(req,res) => {
    res.send(users)
})

app.post('/users', (req,res) => {
    const newUser = {id : users.length + 1, ...req.body}
    users.push(newUser)
    res.send(users)
})

app.put('/users/:id', (req,res) => {
    const userId = parseInt(req.params.id)
    const index = users.findIndex(user => user.id === userId)
    if( index === -1 ){
    return res.status(404).json({message : "404 Page Not Found!"})
    }
    users[index] = {id : userId, ...req.body}
    res.send(users[index])
})

app.patch('/users/:id', (req,res) => {
    const userId = parseInt(req.params.id)
    const index = users.findIndex(user => user.id === userId)
    if( index === -1 ){
        return res.status(404).json({message : "404 Page Not Found"})
    }
    users[index] = {...users[index], ...req.body}
    res.json(users[index])
})

app.delete('/users/:id', (req,res) => {
    const userId = parseInt(req.params.id)
    const index = users.findIndex(user => user.id === userId)
    if( index === -1 ){
        return res.status(404).json({message : '404 Page Not Found!'})
    }
    users.splice(index, 1)
    res.json({message : "User deleted successfully"})
})

app.listen(port, () => {
    console.log(`Server is running on port http://localhost:${port}`)
})