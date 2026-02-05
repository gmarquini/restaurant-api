import express from "express";

import { routes } from "./routes";
import { errorHandling } from "./middlewares/error-handling";

const PORT = 3333; // Porta utilizada.
const app = express(); // Inicia epp recebendo de express.

app.use(express.json()); // Recebe os dados em jason no corpo da req.
app.use(routes);

app.use(errorHandling);

app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));
