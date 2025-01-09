import pg from 'pg';
import dotenv from 'dotenv';
import axios, {isCancel, AxiosError} from 'axios';

dotenv.config();

const { Pool } = pg;

const API_URL = "https://api.rawg.io/api/games";
const API_KEY = process.env.API_KEY; 


const pool = new Pool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});


//Establish Db connection
const client = await pool.connect().then(() => {console.log('Conected to postgresSQL database');}).catch((err) => {console.error('error connecting to database', err)});




    async function getData(){
        let APIURL =`${API_URL}?key=${API_KEY}`; 
      
        
   


    }


getData();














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