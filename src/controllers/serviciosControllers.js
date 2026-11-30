//get de all servicios en controllers

import Servicio from "../models/ServicioModel.js";

export const todosLosServicios = async (req, resp) => {
    try {
        // console.log("filtro", req.query);
        const allService = await Servicio.find(req.query);

        resp.status(200).json({
            ok: true,
            mensaje: "aca se reciben todos los servicios correctamente",
            allService, //frontend/cliente
        });
    } catch (error) {
        resp.status(500).json({
            ok: false,
            mensaje: "Error del servidor.",
        });
    }
};

// POST crear los servicios

export const crearServicio = async (req, resp) => {
    try {
        const nuevoServicio = req.body;

        const existeServicio = await Servicio.findOne({
            nombre: nuevoServicio.nombre,
        });

        if (existeServicio) {
            return resp.status(409).json({
                ok: false,
                mensaje: "Lo siento ya existe",
            });
        }

        const service = await Servicio.create(nuevoServicio);

        resp.status(201).json({
            ok: true,
            mensaje: "creado correctamente",
            service, //frontend/cliente
        });
    } catch (error) {
        console.error("Error al crear el servicio:", error);
        resp.status(500).json({
            ok: false,
            mensaje: "Error del servidor.",
        });
    }
};

// put actualizar

export const actualizarServicioId = async (req, resp) => {
    try {
        const id = req.params.id;
        const servicioActualizado = await Servicio.findByIdAndUpdate(
            id,
            req.body,
            { nombre: true },
        );

        resp.status(200).json({
            ok: true,
            mensaje: `servicio actualizado`,
            servicioActualizado,
        });
    } catch (error) {
        resp.status(500).json({
            ok: false,
            mensaje: "Error del servidor.",
        });
    }
};

// delete servicio
export const borrarServicioId = async (req, resp) => {
    try {
        const id = req.params.id;
        const servicioEliminado = await Servicio.findByIdAndDelete(id);

        resp.status(200).json({
            ok: true,
            mensaje: `servicio eliminado correctamente`,
            servicioEliminado,
        });
    } catch (error) {
        resp.status(500).json({
            ok: false,
            mensaje: "Error del servidor.",
        });
    }
};


