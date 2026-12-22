import express from 'express'
import fetch from 'node-fetch'
import {port, view} from './config/appConfig.js'

const app = express()

app.set('view engine', view)

app.use(express.static('public'))

app.get('/photos', async(req,res) => {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/photos')
    if(!response.ok){
        throw new error(`API error : ${response.status}`)
    }

    const allPhotos = await response.json()

    // Pagination setting 
    const limit = 20;
    const page = Math.max(1, parseInt(req.query.page) || 1)

    // Calculate pagination 
    const totalPhotos = allPhotos.length;
    const totalPages = Math.ceil(totalPhotos / limit)

    const currentPage = Math.min(page, totalPages)

    const startIndex = (currentPage - 1) * limit;
    const endIndex = startIndex + limit;
    const photos = allPhotos.slice(startIndex, endIndex)

    res.render('data', {
        data : photos,
        currentPage,
        totalPages
    }) 
    } catch (error) {
        res.status(500).send(`Error fetching photos: ${error.message}`)
    }

})

app.listen(port, () => {
    console.log(`Server is listing on port http://localhost:${port}`)
})