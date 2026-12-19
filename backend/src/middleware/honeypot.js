/**
 * Spam trap. Add a hidden input named "_hp" to a form: humans never fill it, bots do.
 * Bots get a fake success response and nothing is saved.
 */
export function honeypot(req, res, next) {
  if (req.body && typeof req.body._hp === 'string' && req.body._hp.trim() !== '') {
    return res.status(201).json({ success: true, message: 'Thank you. Your submission has been received.' });
  }
  next();
}
