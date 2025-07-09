import pg from 'pg';
import express from 'express';
import dotenv from 'dotenv';
import axios, {isCancel, AxiosError} from 'axios';
import cors from 'cors';


dotenv.config();

const { Pool } = pg;
const app = express();
app.use(cors());
app.use(express.json());
const API_URL = "https://api.rawg.io/api/games";
const API_KEY = process.env.API_KEY; 


const pool = new Pool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

// PostgreSQL connection check
pool.connect()
  .then(() => console.log('Connected to PostgreSQL database'))
  .catch((err) => console.error('Error connecting to database:', err));




//Establish Db connection
// const client = await pool.connect().then(() => {console.log('Conected to postgresSQL database');}).catch((err) => {console.error('error connecting to database', err)});




//     async function getData(){
//         let APIURL =`${API_URL}?key=${API_KEY}`; 
      
        
   


//     }


// getData();



app.get('/api/games/search', async (req, res) => {
    const query = req.query.query;
    if (!query) {
      return res.status(400).json({ error: 'Missing query parameter' });
    }
  
    try {
        console.log(`Calling RAWG with: ${API_URL}?key=${API_KEY}&search=${query}`);
        const response = await axios.get(API_URL, {
        params: {
          key: API_KEY,
          search: query
        }
      });
      res.json(response.data.results);
    } 
    catch (err) {
        console.error('RAWG API error:', err?.response?.data || err.message || err);
        res.status(500).json({ error: 'Failed to fetch games from RAWG API' });
    }      
  });
  
  // Start server
  const PORT = process.env.PORT || 3001;
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });








/** 

    pool.query('SELECT * FROM  public."User"', (err, result) => {

        if(err){
           console.error('Error with query: ', err);
        }else {
           console.log('Data: ', result.rows );
        }
       
       
       });
    


*/

//getData();