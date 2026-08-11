require("dotenv").config();

const requiredEnv = [
    "PORT",
    "DB_HOST",
    "DB_USER",
    "DB_NAME",
    "DB_PASSWORD",
    "DB_PORT",

    "JWT_SECRET",
    "JWT_EXPIRES_IN",

    "REFRESH_SECRET",
    "REFRESH_EXPIRES_IN"
]

requiredEnv.forEach((key)=>{
    if(!process.env[key]){
        throw new Error(`Missing envoirment variable ${key}`);
    }
});

module.exports = {
    port: process.env.PORT,
    nodeEnv: process.env.NODE_ENV,

    database:{
        host: process.env.DB_HOST,
        port: process.env.DB_PORT,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_NAME,
    },

    jwt:{
        aceessSecret: process.env.JWT_SECRET,
        aceessExpiresIn: process.env.JWT_EXPIRES_IN,

        refreshSecret: process.env.REFRESH_SECRET,
        refreshExpiresIn: process.env.REFRESH_EXPIRES_IN,
    }
}