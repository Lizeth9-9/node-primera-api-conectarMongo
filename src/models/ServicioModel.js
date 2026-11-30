import { Schema, model } from "mongoose";

const nuevoServicio = new Schema({
    nombre: {
        type: String,
        trim: true, // elimina espacios
        unique: true,
        required: true,
    },
    descripcion: {
        type: String,
        trim: true, // elimina espacios
    },
});

const Servicio = model("Servicio", nuevoServicio);

export default Servicio;

