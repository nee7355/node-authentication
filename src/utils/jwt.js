const jwt = require("jsonwebtoken");
const jwtConfig = require("../config/jwt.config");
const env = require("../config/env");

const generateAccessToken = (payload)=>{

    return jwt.sign(
        payload,
        env.jwt.aceessSecret,
        {
            expiresIn: env.jwt.aceessExpiresIn
        }
    )
}

const generateRefreshToken = (payload)=>{

    return jwt.sign(
        payload,
        env.jwt.refreshSecret,
        {
            expiresIn: env.jwt.refreshExpiresIn
        }
    )
}

const verifyAccessToken = (token)=>{

    return jwt.verify(token, env.jwt.aceessSecret);
}

const verifyRefreshToken = (token)=>{

    return jwt.verify(token, env.jwt.refreshSecret)
}

module.exports = {
    generateAccessToken,
    generateRefreshToken,
    verifyAccessToken,
    verifyRefreshToken,
}