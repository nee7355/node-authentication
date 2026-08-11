const env = require('./env');

module.exports = {
    accessToken:{
        secret : env.jwt.aceessSecret,
        expiresIn: env.jwt.aceessExpiresIn,
    },
    refreshToken:{
        secret : env.jwt.refreshSecret,
        expiresIn: env.jwt.refreshExpiresIn,
    }
}