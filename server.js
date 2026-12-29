const http = require('node:http')

const server = http.createServer((req,res) => {
    console.log("Someone asked for :", req.url)

    res.writeHead(200, {
        "Content-Type": 'text/plain'
    })
    res.end(" Salma's shop")

})

server.listen(3000, () => {
  console.log('Server running at http://localhost:3000')
})
