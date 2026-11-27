const userService = require('../services/userService')


exports.AddUser = async (req,res,next) => {
  try {
    const user = await userService.createdUser(req.body);
    const {password, ...userWithoutPassword} = user.toJSON()
    res.status(201).json(userWithoutPassword)
  } catch (error) {
    next(error);
  }
}


exports.EditUser = async (req, res, next) => {
  const id = req.params.id;
  const data = req.body;
  try {
    const UserExist = await User.findOne({ where: { id: id } });
    if (!UserExist) {
      res.status(500).json({
        message: "User does not exist",
      });
    } else {
      await UserExist.update(data);
      res.status(200).json({
        message: "User updated successfully",
      });
    }
  } catch (error) {
    res.status(500).json({
      message: "Error updating user",
      error: error.message,
    });
  }
};

exports.DeleteUser = async (req, res, next) => {
  try {
    const userExist = await User.findOne({ where: { id: req.body.user.id } });
    if (userExist) {
      userExist.BOO_DEL = 1;
      userExist.save();
      res.status(200).json({
        message: "user deleted successfuly",
      });
    }
  } catch (error) {
    res.status(500).json({
      message: "Error deleting user",
      error: error.message,
    });
  }
};

exports.listUser = async (req, res, next) => {
    try {
      const users = await userService.listUser(req.body)
      res.status(200).json(users)
    } catch (error){
       next(error);
    }}

/* exports.LoggingIn = async (req, res, next) => {
  const userData = req.body;
  try {
    const userExist = await User.findOne({ where: { email: userData.email } });
    if (!userExist) {
      res.status(500).json({
        message: "this user does not exist",
        error: error.message,
      });
    } else {
      res.status(200).json({
        message: "User connected successfuly",
        data: userExist.name
      });
    }
  } catch (error) {
    res.status(500).json({
      message: "Error while fetching data",
      error: error.message,
    });
  }
}; */

exports.LoggingIn = async (req, res, next) => {
    try {
        const  {user,token} = await userService.loginUser(req.body);
        if (!user) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        res.status(200).json({
            message: "User connected successfully",
            data: user.name,
            token
        });
    } catch (error) {
        next(error);
    }
}