//.... 1) import the json server....
const jsonServer = require('json-server')
//... 5) import cors
const cors = require("cors")

//... 2) create server using json-server...
const server = jsonServer.create()

//.... 3) setup a middleware
const middleware = jsonServer.defaults()

//... 4) set up routes
const route = jsonServer.router("db.json")

//.... 6) implimenting use
server.use(cors())
server.use(middleware)
server.use(route)

//.... 7) create a port
const PORT = process.env.PORT || 3000

//.... 8) start server
server.listen(PORT,()=>{
    console.log("server running in port " ,PORT);
    
})




