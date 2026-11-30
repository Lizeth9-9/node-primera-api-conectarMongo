import { Schema, model } from "mongoose";

const nuevoProducto = new Schema({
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

const Producto = model("Producto", nuevoProducto);

export default Producto;
