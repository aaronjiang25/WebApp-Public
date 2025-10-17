import pool from '../db/index.js';
import axios from 'axios';
import OpenAI from 'openai';

const API_URL = "https://api.rawg.io/api/games";
const API_KEY = process.env.API_KEY;

export const searchGames = async (req, res) => {
    const { query } = req.query;
    if (!query) {
        return res.status(400).json({ error: 'Missing query parameter' });
    }

    try {
        console.log(`Calling RAWG with: ${API_URL}?key=${API_KEY}&search=${query}`);
        const response = await axios.get(API_URL, {
        params: { key: API_KEY, search: query }
        });
        res.json(response.data.results);
    } catch (err) {
        console.error('RAWG API error:', err?.response?.data || err.message);
        res.status(500).json({ error: 'Failed to fetch games from RAWG API' });
    }
};

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
  });
  
  export const getRecommendations = async (req, res) => {
    const { genre, platform } = req.query;
    if (!genre || !platform) {
      return res
        .status(400)
        .json({ error: 'Please provide both ?genre= and &platform=' });
    }
  
    const prompt = `
  Recommend a video game for a player who likes ${genre} games on ${platform}.
  Return ONLY a JSON array of objects, each with:
    title, genres (array), platform, shortDescription, price.
  `;
  
    try {
      const response = await openai.chat.completions.create({
        model: 'gpt-3.5-turbo',
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.8,
        max_tokens: 400,
      });
  
      // the assistant’s reply is in response.choices[0].message.content
      const text = response.choices[0].message.content.trim();
      const recommendations = JSON.parse(text);
      return res.json(recommendations);
  
    } catch (err) {
      console.error('OpenAI error:', err);
      return res.status(500).json({ error: 'Recommendation fetch failed' });
    }
  };