import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import pool from './db/index.js';
import gameRoutes from './routes/GameRoutes.js'

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());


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

app.use('/api/games', gameRoutes);

  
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