import {
    actualizarPQRS,
    crearPQRS,
    eliminarPQRS,
    obtenerPQRS,
    obtenerPQRSbyID
} from '../models/pqrsModel.js';

// 1. Consultar todas las PQRS registradas (GET /pqrs)
export const listPQRS = (req, res) => {
    try {
        const pqrsList = obtenerPQRS();
        return res.status(200).json({
            success: true,
            mensaje: "Listado de PQRS obtenido con éxito",
            data: pqrsList
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            mensaje: "Error en el servidor al obtener las PQRS",
            error: error.message
        });
    }
};

// 2. Consultar una PQRS específica (GET /pqrs/:id)
export const listPQRSbyID = (req, res) => {
    try {
        const { id } = req.params;
        const pqrs = obtenerPQRSbyID(parseInt(id));
        
        if (!pqrs) {
            return res.status(404).json({
                success: false,
                mensaje: `No se encontró la PQRS con ID ${id}`
            });
        }

        return res.status(200).json({
            success: true,
            mensaje: "PQRS específica obtenida con éxito",
            data: pqrs
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            mensaje: "Error en el servidor al obtener la PQRS",
            error: error.message
        });
    }
};

// 3. Registrar una nueva PQRS (POST /pqrs)
export const createPQRS = (req, res) => {
    try {
        const body = req.body || {};
        const { tittle, description } = body;
        
        if (!Object.keys(body).length || !tittle || !description) {
            return res.status(400).json({
                success: false,
                mensaje: "El cuerpo de la petición es obligatorio y debe incluir 'tittle' y 'description'"
            });
        }

        const nuevaPQRS = crearPQRS(tittle, description);
        return res.status(201).json({
            success: true,
            mensaje: "PQRS creada con éxito",
            data: nuevaPQRS
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            mensaje: "Error en el servidor al crear la PQRS",
            error: error.message
        });
    }
};

// 4. Actualizar una PQRS existente (PUT /pqrs/:id)
export const updatePQRS = (req, res) => {
    try {
        const { id } = req.params;
        const updatedFields = req.body;

        const pqrsActualizada = actualizarPQRS(id, updatedFields);
        
        if (!pqrsActualizada) {
            return res.status(404).json({
                success: false,
                mensaje: `No se encontró la PQRS con ID ${id} para actualizar`
            });
        }

        return res.status(200).json({
            success: true,
            mensaje: "PQRS actualizada con éxito",
            data: pqrsActualizada
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            mensaje: "Error en el servidor al actualizar la PQRS",
            error: error.message
        });
    }
};

// 5. Eliminar una PQRS (DELETE /pqrs/:id)
export const deletePQRS = (req, res) => {
    try {
        const { id } = req.params;
        const eliminado = eliminarPQRS(id);

        if (!eliminado) {
            return res.status(404).json({
                success: false,
                mensaje: `No se encontró la PQRS con ID ${id} para eliminar`
            });
        }

        return res.status(200).json({
            success: true,
            mensaje: "PQRS eliminada con éxito"
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            mensaje: "Error en el servidor al eliminar la PQRS",
            error: error.message
        });
    }
};