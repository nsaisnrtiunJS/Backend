import express from 'express'
import { port, view } from './config/appConfig.js'

const app = express()

app.set('view engine', view)

const users = [
    {id : 1, name : 'Samiul', role : 'Admin'},
    {id : 2, name : 'Sumu', role : 'Editor'},
    {id : 3, name : 'Harry', role : 'Viewer'}
]

app.get('/users/:id', (req,res) => {
    const {id} = req.params;
    const user = users.find(u => u.id === parseInt(id))
    res.render('user', {user})
})

app.listen(port, () => {
    console.log(`Server is listing on port http://localhost:${port}`)
})