import express from 'express'
import { port, viewEngine } from './config/appConfig.js'
import homeRoutes from './routes/homeRoutes.js'

const app = express()

app.set('view engine', viewEngine)

app.use('/', homeRoutes)

app.listen(port, () => {
    console.log(`Server is listing on port http://localhost:${port}`)
})