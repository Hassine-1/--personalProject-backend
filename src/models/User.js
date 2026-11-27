const Sequelize = require('sequelize');

const sequelize = require('../utils/database');

const User = sequelize.define('user', {
    id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        allowNull:false,
        primaryKey:true
    },
    name: Sequelize.STRING,
    last_name: Sequelize.STRING,
    age: Sequelize.INTEGER,
    city: Sequelize.STRING,
    work: Sequelize.STRING,
    BOO_DEL:Sequelize.INTEGER,
    password:Sequelize.STRING,
    email:Sequelize.STRING
    },
    {
    timestamps: false
    });

module.exports = User;