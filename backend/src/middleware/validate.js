import { ApiError } from '../utils/ApiError.js';

/**
 * Validates req.body with a zod schema. On success req.body is replaced with the parsed,
 * trimmed data (unknown fields are stripped, so nobody can inject e.g. `role: "admin"`).
 */
export const validate = (schema) => (req, _res, next) => {
  const result = schema.safeParse(req.body ?? {});

  if (!result.success) {
    const errors = {};
    for (const issue of result.error.issues) {
      const key = issue.path.join('.') || 'form';
      if (!errors[key]) errors[key] = issue.message;
    }
    const first = Object.values(errors)[0];
    return next(new ApiError(400, first, errors));
  }

  req.body = result.data;
  next();
};
