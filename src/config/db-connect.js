import mongoose from "mongoose";

export const dbConect = async () => {
    try {
        await mongoose.connect(process.env.URI);
        console.log(`Conectada correctamente`);
    } catch (error) {
        throw "Error de conexion de bases de datos con Mongo";
    }
};
