const express = require('express');


const cors = require("cors");
const helmet = require('helmet');
const morgan = require('morgan');

const cookieParser = require('cookie-parser');

const authRoutes  = require("./routes/auth.route");

const errorMiddleware = require("./middlewares/error.middleware");

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended:true}))
app.use(cookieParser());
app.use(morgan("dev"));


app.get("/health", (req, res)=>{
    return res.status(200).json({
        success:true,
        message: "Server is running"
    })
})

app.use((req, res, next) => {
    console.log(req.method, req.url);
    next();
});

app.use("/api/v1/auth", authRoutes);

app.use((req, res)=>{
    return res.status(404).json({
        success: false,
        message: "Route not found"
    })
})

app.use(errorMiddleware);

module.exports = app;