require('dotenv').config()
const express = require('express')
const cors = require('cors')
require('./config/db')
const router = require('./router/routing')

const portfolioServer = express()
portfolioServer.use(cors())
portfolioServer.use(express.json())
portfolioServer.use(router)
const PORT = process.env.PORT || 4000

portfolioServer.listen(PORT, () => {
    console.log(`Portfolio Server is Started at port ${PORT}...`);

})
portfolioServer.get('/', (req, res) => { res.status(200).send(`<h1>Portfolio Server is Started....And Waiting For Client Request !!!</h1>`) })
