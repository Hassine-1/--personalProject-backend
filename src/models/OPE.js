const Sequelize = require('sequelize');

const sequelize = require('../utils/database');

const OPE = sequelize.define('ope', {
    ID_OPE: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        allowNull:false,
        primaryKey:true
    },
    CODE_OPE: Sequelize.STRING,
    LIB_OPE: Sequelize.STRING,
    ID_SIG_CRE: Sequelize.STRING,
    ID_SIG_MAJ: Sequelize.STRING,
    DAT_CRE: Sequelize.STRING,
    DAT_DEB: Sequelize.STRING,
    DAT_FIN: Sequelize.STRING,
    BOO_ACT: Sequelize.STRING
    },
    {
    timestamps: false
    });

module.exports = OPE;