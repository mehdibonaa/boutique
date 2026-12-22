export const notFound = (req, res, next) => {
  res.status(404).json({ error: `Route ${req.originalUrl} introuvable` });
};
next();