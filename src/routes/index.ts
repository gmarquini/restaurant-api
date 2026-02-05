// Arquivo para unir todas as rotas.

import { Router } from "express";

import { tablesSessionRoutes } from "./tables-sessions-routes";
import { productsRoutes } from "./products-routes";
import { tablesRoutes } from "./tables-routes";
import { ordersRoutes } from "./orders-routes";

const routes = Router();
routes.use("/products", productsRoutes);
routes.use("/tables", tablesRoutes);
routes.use("/tables-session", tablesSessionRoutes);
routes.use("/orders", ordersRoutes);

export { routes };
