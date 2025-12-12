/* eslint-disable no-undef */
import express from 'express';
import cors from 'cors';
import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

app.post('/api/chat', async (req, res) => {
  const { message, userDetails } = req.body;

  try {
    
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
    
    const prompt = `
      You are a career counselor for a Class 10 student named ${userDetails.name}.
      1. ONLY answer questions related to careers, streams (Science/Commerce/Arts), and subjects.
      2. If the user asks about coding, jokes, or general topics, politely refuse.
      3. Keep answers concise.
      4. The student is interested in: ${userDetails.interest}.
      
      Student Question: ${message}
    `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    res.json({ reply: response.text() });
  } catch (error) {
    console.error(" Chat Error:", error);
    res.status(500).json({ reply: "Error connecting to AI" });
  }
});

app.listen(3000, () => console.log('Server running on port 3000'));