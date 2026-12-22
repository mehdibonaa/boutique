import "dotenv/config";
import express from "express";
import avisRouter from "./src/routes/avis.js";
import categoriesRouter from "./src/routes/categories.js";
import clientRouter from "./src/routes/client.js";
import commandesRouter from "./src/routes/commandes.js";
import lignesRouter from "./src/routes/lignes.js";
import produitRouter from "./src/routes/produit.js";
import { notFound } from "./src/middlewares/notFound.js";
import { errorHandler } from "./src/middlewares/errorHandler.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Boutique REST API is running" });
});

app.use("/avis", avisRouter);
app.use("/categories", categoriesRouter);
app.use("/clients", clientRouter);
app.use("/commandes", commandesRouter);
app.use("/lignes-commande", lignesRouter);
app.use("/produits", produitRouter);

app.use(notFound);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});