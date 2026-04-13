import express from "express";
import cors from "cors";
import ProductsRoutes from "./routes/ProductRoutes.js";
import CategorysRoutes from "./routes/CategoryRoutes.js";
import errorHandler from "./middleware/errorHandler.js";

const app = express();

app.use(cors());
app.use(express.json());

// http://localhost:3000/produtos
// http://localhost:3000/Categorias
app.use("/produto", ProductsRoutes);
app.use("/categoria", CategorysRoutes);

app.use(errorHandler);

export default app;
