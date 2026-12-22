import "dotenv/config";
import express from "express";
import { notFound } from "./src/middlewares/notFound.js";
import { errorHandler } from "./src/middlewares/errorHandler.js";
// import your partner's routers here using `import ... from "./src/routes/..."`

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Mount routers here

app.use(notFound);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});