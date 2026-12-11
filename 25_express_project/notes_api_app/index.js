import express from 'express'

const app = express()
const port = 3002

app.use(express.json())

const notes = []


// Home page
app.get('/', (req,res) => {
    res.send(`Hello from Notes App home page.`)
})

// Getting notes 
app.get('/notes', (req,res) => {
    res.json({
        success : true,
        data : notes
    })
})

// Add or Create Note
app.post('/notes', (req,res) => {
    const {title, content} = req.body;
    const newNote = {
        id : notes.length + 1,
        title,
        content
    }
    notes.push(newNote)
    res.json({
        success : true,
        data : notes
    })
})

// Getting id 
app.get('/notes/:id', (req,res) => {
    const note = notes.find(note => note.id === parseInt(req.params.id))
    if(!note){
        return res.status(404).json({
            success : false,
            message : 'Note not Found'
        })
    }
    res.json({
        success : true,
        data : note
    })
})

// Update user by PUT 
app.put('/notes/:id', (req,res) => {
    const note = notes.find(note => note.id === parseInt(req.params.id))
    if(!note){
        return res.status(404).json({
            success : false,
            message : 'Note not Found'
        })
    }
    const {title, content} = req.body;
    note.title = title || note.title;
    note.content = content || note.content;
    res.json({
        success : true,
        message : 'Note added successfully',
        data : note
    })
})

// Note delete 
app.delete('/notes/:id', (req,res) => {
    const noteIndex = notes.findIndex(note => note.id === parseInt(req.params.id))
    if(noteIndex === -1){
        return res.status(404).json({
            success : false,
            message : 'Note not Found'
        })
    }
    const deleted = notes.splice(noteIndex, 1)
    res.json({
        success : true,
        message : 'Note deleted successfully',
        data : deleted
    })
})


app.listen(port, () => {
    console.log(`Server is listing on port http://localhost:${port}`)
})