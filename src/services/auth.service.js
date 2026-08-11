const HTTP_STATUS = require("../constants/httpStatus");
const MESSAGE = require("../constants/message");
const authRepository = require("../repositories/auth.repository");
const ApiError = require("../utils/ApiError");
const { generateAccessToken, generateRefreshToken } = require("../utils/jwt");
const { hashPassword, comparePassword } = require("../utils/password");

const register =  async (userData) =>{
    const existingUser = await authRepository.findUserByEmail(userData.email);

    console.log("service")

    if(existingUser){
        throw new ApiError(409, "Email already exists");
    }

    const encryptPass = await hashPassword(userData.password);

    const newUser  = {
        name: userData.name,
        email: userData.email,
        password: encryptPass,
        role: "USER"
    }

    const createUser = await authRepository.createUser(newUser);

    return {
        id: createUser.id,
        name: createUser.name,
        email: createUser.email,
        role: createUser.role
    }
}


const login = async({email, password})=>{
console.log("service")
    const user = await authRepository.findUserByEmail(email);

    if(!user){
        throw new ApiError(
            HTTP_STATUS.UNAUTHORIZED,
            MESSAGE.AUTH.UNAUTHEORIZED
        );
    }

    const isPasswordValid = await comparePassword(password, user.password);

    if(!isPasswordValid){
        throw new ApiError(
            HTTP_STATUS.UNAUTHORIZED,
            MESSAGE.AUTH.INVALID_CREDENTIALS
        )
    }


    const payload = {
        id: user.id,
        email: user.email,
        role: user.role,
    }

    const accessToken = generateAccessToken(payload);

    const refreshToken = generateRefreshToken(payload);


    return {
        user: {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
        },
        accessToken,
        refreshToken
    }
}

module.exports = {
    register,
    login
};