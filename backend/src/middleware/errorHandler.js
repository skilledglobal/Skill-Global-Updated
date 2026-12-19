import multer from 'multer';
import { config } from '../config/env.js';
import { ApiError } from '../utils/ApiError.js';

export function notFound(req, _res, next) {
  next(new ApiError(404, `Route not found: ${req.method} ${req.originalUrl}`));
}

// eslint-disable-next-line no-unused-vars
export function errorHandler(err, req, res, _next) {
  let status = err.status || err.statusCode || 500;
  let message = err.message || 'Something went wrong.';
  let errors = err.errors;

  if (err instanceof multer.MulterError) {
    status = err.code === 'LIMIT_FILE_SIZE' ? 413 : 400;
    message = err.code === 'LIMIT_FILE_SIZE' ? 'Your CV or resume must be 2 MB or smaller.' : 'Invalid file upload.';
    errors = { resume: message };
  } else if (err.name === 'ValidationError' && err.errors) {
    // Mongoose validation error
    status = 400;
    errors = Object.fromEntries(Object.entries(err.errors).map(([key, value]) => [key, value.message]));
    message = Object.values(errors)[0];
  } else if (err.code === 11000) {
    status = 409;
    message = 'This record already exists.';
  } else if (err.name === 'CastError') {
    status = 400;
    message = 'Invalid ID.';
  } else if (err.type === 'entity.parse.failed') {
    status = 400;
    message = 'Invalid JSON in request body.';
  } else if (err.type === 'entity.too.large') {
    status = 413;
    message = 'Request is too large.';
  }

  if (status >= 500) {
    console.error(`[${req.method} ${req.originalUrl}]`, err);
    if (config.isProd) message = 'Something went wrong on our side. Please try again later.';
  }

  res.status(status).json({
    success: false,
    message,
    ...(errors ? { errors } : {}),
    ...(!config.isProd && status >= 500 ? { stack: err.stack } : {})
  });
}
