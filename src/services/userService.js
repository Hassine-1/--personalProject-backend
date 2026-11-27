const User = require("../models/User");
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken");
const { Op } = require("sequelize");
exports.createdUser = async (userData) => {
  
    const { name, last_name, age, city, work, email, password } = userData;
    if (!name) {
      throw new Error('Name is required')
    }
    const hashedPassword = await bcrypt.hash(password,10)
    const user = await User.create({
      name,
      last_name,
      age,
      city,
      work,
      email,
      password: hashedPassword
    });

    return user;
  
};

exports.loginUser = async (userData) => {
    console.log(userData.email)
    const user = await User.findOne({where:{email:userData.email}})
    console.log(user)
    if (!user) return {message: 'User not found !!!!'}

    const validPassword = await bcrypt.compare(userData.password, user.password)
    const token = jwt.sign(
        {
            id: user.id,
            email: user.email
        },
        process.env.JWT_SECRET,
        { expiresIn: "1h" }
    );
    if (validPassword) return {user, token}
    return null
}

exports.listUser = async (data) => {
    if (!data) {
        throw new Error ('Error while fetching data')
    }
    const limit = data.limit;
    const offset = (data.offset - 1) * limit;
    const list = await User.findAll({
      limit: limit,
      offset: offset,
      where: { BOO_DEL: { [Op.ne]: 1 } },
    });
    const count = await User.count({ where: { BOO_DEL: { [Op.ne]: 1 } } });
    return {list,count}
    
  
}