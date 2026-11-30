const Ope = require("../models/OPE");
const { Op } = require("sequelize");
exports.createOpe = async (data) => {
  const ope = await Ope.create({
    ...data,
    DAT_DEB: data.DAT_DEB || null,
    DAT_FIN: data.DAT_FIN || null,
  });
  return ope.toJSON();
};
