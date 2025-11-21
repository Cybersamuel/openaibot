import express from 'express';
import OpenAI from 'openai';
import bodyParser from 'body-parser';
import 'dotenv/config';

const app = express();

app.use(bodyParser.json());

app.use(bodyParser.urlencoded({ extended: true })); 

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

app.post('/converse', async (req, res) => { 

  const message = req.body.message;

  const chatCompletion = await openai.chat.completions.create({
    model: 'gpt-3.5-turbo',
    messages: [{ role: 'user', content: message }],
  });

  res.send(chatCompletion.choices[0].message);
  console.log(chatCompletion.choices[0].message); 
}); 

app.listen(process.env.PORT, () => {
    console.log(`Server listening on port ${process.env.PORT}`);
});

