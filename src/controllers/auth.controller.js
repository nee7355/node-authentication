const { cookieOptions } = require("../config/cookie.config");
const { accessToken } = require("../config/jwt.config");
const MESSAGE = require("../constants/message");
const asyncHandler = require("../utils/asyncHandler");
const authService = require("../services/auth.service");
const ApiResponse = require("../utils/ApiResponse");

const register = asyncHandler(async(req, res)=>{
    const user = await authService.register(req.body);
    console.log("controller")
    return ApiResponse.created(res, user, "User registered successfull")
})


const login = asyncHandler(async(req, res)=>{
    console.log("controller")
    const result = await authService.login(req.body);

    res.cookie(
        "refreshToken",
        result.refreshToken,
        cookieOptions
    )

    return ApiResponse.success(res,{
        user: result.user,
        accessToken: result.accessToken
    })
    MESSAGE.AUTH.LOGIN_SUCCESS
})

module.exports={
    register,
    login
}; 