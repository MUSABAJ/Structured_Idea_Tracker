import express from 'express'
const route = express.Router()

route.get('/', (req, res) => {
    res.json({message: 'Idea tracker API is up and running'})
})
