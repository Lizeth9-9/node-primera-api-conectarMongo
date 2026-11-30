import Producto from "../models/ProductoModel.js";

//get de all productos en controllers
export const todosLosProductos = async (req, resp) => {
    try {
        const allProduct = await Producto.find(req.query);
        resp.status(200).json({
            ok: true,
            mensaje: "aca se reciben los productos",
            allProduct,
        });
    } catch (error) {
        resp.status(500).json({
            ok: false,
            mensaje: "Error del servidor.",
        });
    }
};

// POST crear los productos

export const crearProducto = async (req, resp) => {
    try {
        const { nombre, descripcion } = req.body;

        const existeProducto = await Producto.findOne({ nombre });

        if (existeProducto) {
            return resp.status(409).json({
                ok: false,
                mensaje: "Lo siento producto ya existe",
            });
        }

        const product = await Producto.create({ nombre, descripcion });

        resp.status(201).json({
            ok: true,
            mensaje: "producto creado correctamente",
            product,
        });
    } catch (error) {
        // console.error(error);
        resp.status(500).json({
            ok: false,
            mensaje: "Error del servidor.",
        });
    }
};

// put actualizar

export const actualizarProductoId = async (req, resp) => {
    try {
        const id = req.params.id;
        const productoActualizado = await Producto.findByIdAndUpdate(
            id,
            req.body,
            { nombre: true },
        );

        resp.status(200).json({
            ok: true,
            mensaje: `productos actualizado`,
            productoActualizado,
        });
    } catch (error) {
        resp.status(500).json({ ok: false, mensaje: "Error del servidor." });
    }
};

// delete productos
export const borrarProductoId = async (req, resp) => {
    try {
        const id = req.params.id;
        const productoEliminado = await Producto.findByIdAndDelete(id);
        resp.status(200).json({
            ok: true,
            mensaje: `producto eliminado`,
            productoEliminado,
        });
    } catch (error) {
        //  console.errror(error)
        resp.status(500).json({ ok: false, mensaje: "Error del servidor." });
    }
};
