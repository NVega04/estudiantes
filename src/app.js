import express from "express";
import router from "./routes/estudiantes.routes.js";
const app = express();

app.use(express.json());

const PORT = 3000;

app.use("/", router);

app.listen(PORT, () => {

    console.log(`Servidor corriendo en puerto ${PORT}`);

});
