const asyncHandler = require("../utils/asyncHandler");
const userService = require("../services/user.service");
const ApiResponse = require("../utils/ApiResponse");

const getProfile = asyncHandler(async(req, res)=>{
    const user = await userService.getProfile(req.user.id);

    return ApiResponse.success(res, user, "Profile fetched successfully");
})

module.exports = {
    getProfile,
}