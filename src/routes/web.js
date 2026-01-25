//API dùng cho serverside rendering

const express = require('express')
const router = express.Router()

router.get('/', (req, res) => {
  res.render('sample.ejs')
  res.send('Hello World!')
})
router.get('/sample', (req, res) => {
})
router.get('/health', (req, res) => {
  res.status(200).send('<h1>ok</h1>')
})

module.exports = router //export the router