const { body } = require("express-validator");


const emailValidator = body("email")
        .trim()
        .toLowerCase()
        .notEmpty()
        .withMessage("Email is required")
        .isEmail()
        .withMessage("Invalid email");


const registerValidation = [
    body("name")
    .trim()
    .notEmpty()
    .withMessage("Name id required")
    .isLength({min:3, max:100})
    .withMessage("Name must be between 3 to 100 character"),
    
    emailValidator,

    body("password")
    .notEmpty()
    .withMessage("password is required")
    .isLength({min:8,  max:30})
    .withMessage("password must be between 8 to 30 character")
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).+$/)
    .withMessage("Password must  contains lowerCase, uppercase, number and speciol character")
];

const loginValidation = [
    emailValidator,

    body("password")
    .notEmpty()
    .withMessage("Password is required")
]

module.exports = {registerValidation, loginValidation};