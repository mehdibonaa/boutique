export const errorHandler = (err, req, res, next) => {
  
  if (err.name === 'ZodError') {
    return res.status(400).json({ error: 'Données invalides', details: err.errors });
  }

  if (err.code === 'P2025') {
    return res.status(404).json({ error: 'Ressource introuvable' });
  }
  
  if (err.code === 'P2002' || err.code === 'P2003') {
    return res.status(400).json({ error: 'Erreur de contrainte base de données' });
  }
  res.status(500).json({ error: err.message || 'Erreur serveur' });
};
