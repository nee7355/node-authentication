const HTTP_STATUS = require("../constants/httpStatus");
const MESSAGE = require("../constants/message");
const ApiError = require("../utils/ApiError");


const getProfile = async(userId) =>{
    const user = await userRepository.findUserById(userId);

    if(!user){
        throw new ApiError(
            HTTP_STATUS.NOT_FOUND,
            MESSAGE.USER.NOT_FOUND
        )
    }

    return user;
}

module.exports = {
    getProfile
}

