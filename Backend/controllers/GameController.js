import pool from '../db/index.js';
import axios from 'axios';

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