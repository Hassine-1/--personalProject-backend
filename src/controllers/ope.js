const opeService = require('../services/opeService')

exports.createOpe = async (req , res, next) => {
    try {
        const data = {
            ...req.body,
            ID_SIG_CRE: req.user.id
        };
        const ope = await opeService.createOpe(data)
        
        return res.status(201).json({
            success: true,
            data: ope
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};