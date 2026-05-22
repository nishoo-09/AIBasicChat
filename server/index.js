import express from 'express'
import cors from 'cors'
import chatRoute from './routes/chat.js'

const app = express()
const PORT = process.env.PORT || 3001

app.use(cors())
app.use(express.json())

app.use('/api', chatRoute)

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`))
