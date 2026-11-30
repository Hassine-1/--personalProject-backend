const express = require("express");
const router = express.Router();
const authMiddleware = require("../middlewares/auth.middelware");

const opeController = require("../controllers/ope");

router.post("/createOpe", authMiddleware,opeController.createOpe);
/* router.post("/users", createUserValidator, userController.AddUser); */



module.exports = router;