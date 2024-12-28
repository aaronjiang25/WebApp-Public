import pg from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const { Pool } = pg;

const pool = new Pool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});


async function main(){
    const client = await pool.connect().then(() => {console.log('Conected to postgresSQL database');}).catch((err) => {console.error('error connecting to database', err)});
}




    pool.query('SELECT * FROM  public."User"', (err, result) => {

        if(err){
           console.error('Error with query: ', err);
        }else {
           console.log('Data: ', result.rows );
        }
       
       
       });
    



main();
//getData();