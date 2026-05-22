import express from 'express'
import ai from '../helper/AIClient.mjs'

const router = express.Router()

router.post('/chat', async(req, res) => {
  const { message } = req.body

  if (!message) {
    return res.status(400).json({ error: 'Message is required' })
  }
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: message
  })

  res.json({ reply: response.text || 'Thanks for your message!' })
})

export default router
