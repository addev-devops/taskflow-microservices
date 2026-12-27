import Joi from 'joi';

export const envValidationSchema = Joi.object({
  PORT: Joi.number().integer().min(1).max(65535).required(),
  DATABASE_URL: Joi.string()
    .uri({ scheme: ['postgresql', 'postgres'] })
    .required(),
  USERS_SERVICE_URL: Joi.string()
    .uri({ scheme: ['http', 'https'] })
    .required(),

  USERS_SERVICE_TIMEOUT: Joi.number().integer().positive().required(),
});
