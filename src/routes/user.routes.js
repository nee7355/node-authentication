const userController = require("../controllers/user.controller");
const { authenticate } = require("../middlewares/auth.middleware");

const router = require("express").Router();

router.get("/profile", authenticate, userController.getProfile);

module.exports = router;