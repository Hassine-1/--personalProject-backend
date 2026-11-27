const express = require("express");
const router = express.Router();

const userController = require("../controllers/user");
const {createUserValidator} = require("../validators/userValidator")

router.post("/users", createUserValidator, userController.AddUser);
router.put("/edit-users/:id", userController.EditUser);
router.post("/list-users", userController.listUser)
router.post("/delete-user",userController.DeleteUser)
router.post("/logging-in",userController.LoggingIn)

module.exports = router;