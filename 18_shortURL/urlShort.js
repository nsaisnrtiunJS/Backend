import http from 'http'
import { v4 as uuidv4 } from 'uuid'
import fs from 'fs'

const PORT = 3002

// 1. Ek actual JavaScript object banayein (inspector module ki jagah)
// 2. Agar pehle se 'urls.json' file bani hai, toh data load kar lein
let url = {}

if (fs.existsSync('urls.json')) {
    try {
        const data = fs.readFileSync('urls.json', 'utf8')
        url = JSON.parse(data)
    } catch (err) {
        url = {}
    }
}

function saveURL() {
    fs.writeFileSync('urls.json', JSON.stringify(url, null, 2))
}

const server = http.createServer((req, res) => {
    if (req.method === 'POST' && req.url === '/shorten') {
        let body = ''
        req.on('data', chunk => {
            body += chunk.toString();
        })
        req.on('end', () => {
            try {
                const { originalUrl } = JSON.parse(body)
                if (!originalUrl) {
                    res.writeHead(400, { 'content-type': 'application/json' })
                    return res.end(JSON.stringify({ error: 'Original URL is required!' }))
                }
                
                // Fixed: uuidv4() call karke slice kiya hai
                const shortId = uuidv4().slice(0, 6)
                
                url[shortId] = originalUrl
                saveURL()
                res.writeHead(201, {'content-type' : 'application/json'})
                res.end(JSON.stringify({ shortUrl : `http://localhost:${PORT}/${shortId}` }))
            } catch (error) {
                res.writeHead(500, { 'content-type': 'application/json' })
                // Fixed: json.stringify -> JSON.stringify
                res.end(JSON.stringify({ error: 'Internal Server Error' }))
            }
        })
    }
    else if(req.method === 'GET'){
        const shortId = req.url.slice(1)  // remove leading slash
        
        // Favicon request ignore karne ke liye (optional safeguard)
        if (shortId === 'favicon.ico') {
            res.writeHead(404)
            return res.end()
        }

        if(url[shortId]){
            res.writeHead(302, { location : url[shortId] })
            res.end()
        } else {
            res.writeHead(404, {'content-type' : 'application/json'})
            res.end(JSON.stringify({ error: 'URL not Found' }))
        }
    } else {
        res.writeHead(404, {'content-type' : 'application/json'})
        res.end(JSON.stringify({ error : 'Not Found' }))
    }
})

server.listen(PORT, () => {
    console.log(`Server is running on port http://localhost:${PORT}`)
})