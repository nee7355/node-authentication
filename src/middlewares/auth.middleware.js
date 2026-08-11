const HTTP_STATUS = require("../constants/httpStatus");
const MESSAGE = require("../constants/message");
const ApiError = require("../utils/ApiError");
const { verifyAccessToken } = require("../utils/jwt");

const authenticate = (req, res, next) => {
    const authHeader = req.headers.autherization;

    if(!authHeader){
        return next(
            new ApiError(HTTP_STATUS.UNAUTHORIZED, "Access token is required")
        )
    }

    if(!authHeader.startsWith("Bearer ")){
        return next(
            new ApiError(HTTP_STATUS.UNAUTHORIZED, "Invalid autherization header")
        )
    }

    const token = authHeader.split(" ")[1];

    try {
        const decoded = verifyAccessToken(token);
        req.user = decoded;
        next();
    } catch (error) {
        return next(
            new ApiError(HTTP_STATUS.UNAUTHORIZED, "Invalid or expired token") 
        )
    }
}

module.exports = {authenticate};