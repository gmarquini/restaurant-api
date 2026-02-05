import { Router } from "express";

import { TablesSessionController } from "@/controllers/tables-sessions-controller";

const tablesSessionRoutes = Router();
const tablesSessionController = new TablesSessionController();

tablesSessionRoutes.get("/", tablesSessionController.index);
tablesSessionRoutes.post("/", tablesSessionController.create);
tablesSessionRoutes.patch("/:id", tablesSessionController.update);

export { tablesSessionRoutes };
