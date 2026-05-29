import { getPQRS } from "../models/pqrsModel.js";


export const listPQRS = (req, res) => {
    res.json({
        "mensaje": "Listando PQRS en el controlador, niña",
        "data": getPQRS(),
    });
};

// export const listPQRSbyID = (req, res) => {
//     res.json({
//         "mensaje": "Listando PQRS por id en el controlador",
//         "data": getPQRSbyID,
//     });
// };

// export const createPQRS = (req, res) => {
//     res.json({
//         "mensaje": "Creando PQRS en el controlador",
//     });
// };

// export const updatePQRS = (req, res) => {
//     res.json({
//         "mensaje": "Actualizando un PQRS en el controlador",
//     });
// };

// export const deletePQRS = (req, res) => {
//     res.json({
//         "mensaje": "Eliminando un PQRS en el controlador",
//         data: deletePQRS,
//     });
// }; 