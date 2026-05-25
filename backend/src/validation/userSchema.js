import Joi from "joi";

const userSchema = Joi.object(
    {
        name: Joi.string().max(50).required(),
        email: Joi.string().email({
            minDomainSegments: 2,
            tlds: { allow: ['com'] },
        }).required(),
        phone: Joi.string().max(13).required(),
        password: Joi.ref('password').required(),
        confirmPassword: Joi.ref("password").required(),
        role: Joi.string().required(),
    });

export default userSchema;