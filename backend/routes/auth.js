const { Router } = require("express");
const { signin, signup } = require("../controllers/authController");

const authRouter = Router();

authRouter.post("/signup", signup);
authRouter.post("/signin", signin);

module.exports = authRouter;