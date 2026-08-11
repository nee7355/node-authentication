const HTTP_STATUS = require("../constants/httpStatus");
const MESSAGE = require("../constants/message");
const ApiError = require("../utils/ApiError")

const errorMiddleware = (err, req, res, next)=>{
    let error = err;
    if(!(err instanceof ApiError)){
        console.error(err);

        error= new ApiError(
            HTTP_STATUS.INTERNAL_SERVER_ERROR,
            MESSAGE.COMMON.INTERNAL_SERVER_ERROR,
        );
    }

    const response = {
        success : false,
        message: error.message,
    }
    if(process.env.NODE_ENV === "development"){
        response.stack = error.stack;
    }
    return res.status(error.statusCode).json(response)
}

module.exports = errorMiddleware;

