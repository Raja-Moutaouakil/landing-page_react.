const express = require('express')
const fs = require('fs')
const path = require('path')
const cors = require('cors')
const bodyParser = require('body-parser')

const app = express()
const PORT = process.env.PORT || 3001

app.use(cors())
app.use(bodyParser.json())

const DATA_FILE = path.join(__dirname, 'reservations.json')

function saveReservation(data) {
  let list = []
  try {
    if (fs.existsSync(DATA_FILE)) {
      const raw = fs.readFileSync(DATA_FILE, 'utf8')
      list = JSON.parse(raw || '[]')
    }
  } catch (err) {
    console.error('Failed reading reservations file', err)
  }
  list.push({ id: Date.now(), ...data })
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(list, null, 2), 'utf8')
  } catch (err) {
    console.error('Failed writing reservations file', err)
  }
}

app.post('/api/reservations', (req, res) => {
  const { name, date, time, guests } = req.body || {}
  if (!name || !date || !time || !guests) {
    return res.status(400).json({ ok: false, error: 'Missing required fields' })
  }

  saveReservation({ name, date, time, guests })
  return res.json({ ok: true, message: 'Reservation received' })
})

app.get('/api/reservations', (req, res) => {
  try {
    if (!fs.existsSync(DATA_FILE)) return res.json([])
    const raw = fs.readFileSync(DATA_FILE, 'utf8')
    return res.json(JSON.parse(raw || '[]'))
  } catch (err) {
    console.error(err)
    return res.status(500).json({ ok: false })
  }
})

app.listen(PORT, () => {
  console.log(`Reservations API running on http://localhost:${PORT}`)
})
