import {actualizarPQRS, crearPQRS, eliminarPQRS, obtenerPQRS, obtenerPQRSbyID} from '../models/pqrsModel.js'

export const listPQRS = (req, res) => {
    res.status(200).json({ success: true, message: "User created",
                "mensaje": "Listando PQRS en el controlador, niña",
        "data": obtenerPQRS()
    }); 
    res.json({

    });
    
};

export const listPQRSbyID = (req, res) => {
    res.json({
        "mensaje": "Listando PQRS por id en el controlador",
        "data": obtenerPQRSbyID(),
    });
};

export const createPQRS = (req, res) => {
    res.json({
        "mensaje": "Creando PQRS en el controlador",
        "data": crearPQRS(),
    });
};

export const updatePQRS = (req, res) => {
    res.json({
        "mensaje": "Actualizando un PQRS en el controlador",
        "data": actualizarPQRS(),
    });
};

export const deletePQRS = (req, res) => {
    res.json({
        "mensaje": "Eliminando un PQRS en el controlador",
        data: eliminarPQRS(),
    });
}; 