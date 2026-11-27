const { celebrate, Joi, Segments } = require("celebrate");

exports.createUserValidator = celebrate({
    [Segments.BODY]: Joi.object({
        name: Joi.string().required(),
        last_name: Joi.string().required(),
        age: Joi.number().required(),
        city: Joi.string().required(),
        work: Joi.string().required(),
        email: Joi.string().required(),
        password: Joi.string().required()
    }),
});