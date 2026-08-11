const mysql = require("mysql2");
const env = require("./env")


const pool = mysql.createPool({
    host: env.database.host,
    port: env.database.port,
    user: env.database.user,
    password: env.database.password,
    database: env.database.database,


    waitForConnections: true,
    connectionLimit: 10,
    queueLimit:0
})
const promisePool = pool.promise();
const connectDB = async()=>{
    try {
        const connection = await promisePool.getConnection();

        console.log("MySQL Connected");
        connection.release();
    } catch (error) {
        console.error("Database Connection Failed");

        throw error;
    }
}


module.exports ={
    pool: promisePool, 
    connectDB
}