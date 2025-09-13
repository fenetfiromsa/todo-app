const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
require('dotenv').config()

const app = express()
const port = process.env.port || 5003
const mongodb = process.env.mongodb
const todoRoutes = require('./routes/todoroutes')

app.use(cors())
app.use(express.json())
app.use('/todos', todoRoutes) 

mongoose.connect(mongodb)
    .then(() => {
        console.log('connected to mongodb')
        app.listen(port, () => {
            console.log(`Server running on port ${port}`)
        })
    })
    .catch(err => console.error('MongoDB connection error:', err))
