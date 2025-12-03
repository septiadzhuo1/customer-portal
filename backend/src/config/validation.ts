import * as Joi from 'joi';

export const configValidationSchema = Joi.object({
  DATABASE_URL: Joi.string().uri().required(),
  PORT: Joi.number().default(3000),
  JWT_ACCESS_SECRET: Joi.string().min(32).required(),
  JWT_REFRESH_SECRET: Joi.string().min(32).required(),
  JWT_ACCESS_EXPIRES_IN: Joi.number().default(900),
  JWT_REFRESH_EXPIRES_IN: Joi.number().default(60 * 60 * 24 * 7),
  RESET_TOKEN_TTL_MINUTES: Joi.number().min(5).default(30),
  FRONTEND_URL: Joi.string().uri().default('http://localhost:5173'),
  MAIL_FROM_ADDRESS: Joi.string().email().default('noreply@customer-portal.dev'),
});
