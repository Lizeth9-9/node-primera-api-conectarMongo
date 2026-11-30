import express from "express";
import "dotenv/config";
import rutasServicios from "./routers/serviciosRouters.js";
import rutasProductos from "./routers/productosRouters.js";
import { dbConect } from "./config/db-connect.js";
import helmet from "helmet";


const app = express();
const PORT = process.env.PORT || 3000;

dbConect()
    .then((resp) => {
        console.log(`Conectada correctamente`);
    })
    .catch((error) => {
        console.log("Error de conexion de bases de datos con Mongo");
    });

//RUTAS

//SERVICIOS

// get get all services api/v1/servicios   en app
app.use(express.urlencoded());
app.use(express.json());
app.use(helmet());
app.use("/api/v1/servicios", rutasServicios); // ACA QUEDA LLAMADA app COMO EN SERVICIOS//
app.use("/api/v1/productos", rutasProductos); // ACA QUEDA LLAMADA app COMO EN PRODUCTOS//

app.listen(PORT, () => {
    console.log(`servidor a la escucha del puerto ${PORT}`);
});
