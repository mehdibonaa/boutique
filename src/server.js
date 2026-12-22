import express from 'express';
import 'dotenv/config';
import clientsRouter from './routes/clients.routes.js';
import commandesRouter from './routes/commandes.routes.js';
import avisRouter from './routes/avis.routes.js';
import categoriesRouter from './routes/categories.routes.js';
import produitsRouter from './routes/produits.routes.js';
import lignesRouter from './routes/lignes.routes.js';
import { notFound } from './middlewares/notfound.js';
import { errorHandler } from './middlewares/errorHandler.js';

const app = express();
app.use(express.json());

app.use('/clients', clientsRouter);
app.use('/commandes', commandesRouter);
app.use('/avis', avisRouter);
app.use('/categories', categoriesRouter);
app.use('/produits', produitsRouter);
app.use('/lignes-commande', lignesRouter);

app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Serveur démarré sur http://localhost:${PORT}`));
