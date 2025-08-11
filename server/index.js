
import express from 'express';
import OpenAI from 'openai';
import cors from 'cors';


const app = express();
const port = 3080;

const openai = new OpenAI();

// Middleware to parse JSON bodies
app.use(express.json());

// Use the cors middleware
app.use(cors({
    origin: 'http://localhost:3000' // Allow requests from http://localhost:3000
}));

app.post("/", async(req, res) => {
    try {
        const { message } = req.body;
        const completion = await openai.chat.completions.create({
        model: 'gpt-4o-mini',
        messages: message,
    });
    res.json({content: completion.choices[0]?.message?.content ?? '', role:completion.choices[0]?.message?.role ?? '' })

    } catch (e) {
    res.status(500).json({ error: e.message || 'Error' });
  }
});

app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});