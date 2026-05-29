const PQRS = [
    {
        "id": 1,
        "tittle": "Peticion",
        "description": "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque sed nisi non nunc semper auctor eu in purus. Etiam rhoncus rutrum eros sed rhoncus",
    },
    {
        "id": 2,
        "tittle": "Queja",
        "description": "Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Nullam mollis nulla at orci malesuada, a viverra elit pulvinar.",
    },
    {
        "id": 3,
        "tittle": "Reclamo",
        "description": "Ut leo lectus, tincidunt quis suscipit et, aliquam id lectus. Proin vitae lacus sollicitudin, ultrices dolor non, sollicitudin purus. Aenean aliquet eros id magna cursus, rhoncus efficitur erat maximus.",
    },
    {
        "id": 4,
        "tittle": "Solicitud",
        "description": "Nulla ut imperdiet justo. Nam eu sem lacinia, maximus sapien sit amet, tempus est. Suspendisse volutpat felis a libero vehicula finibus. Sed ipsum mi, mattis interdum justo congue",
    }
]


export const obtenerPQRS = () => {
    return PQRS;
}

export const obtenerPQRSbyID = (id) => {
    return PQRS.find((u) => u.id === id);
}

export const crearPQRS = (tittle, description) => {
    // Generar ID autoincremental de forma segura
    const nuevoId = PQRS.length > 0 ? PQRS[PQRS.length - 1].id + 1 : 1;

    const nuevaPQRS = {
        id: nuevoId,
        tittle: tittle,
        description: description
    };

    PQRS.push(nuevaPQRS); // Agrega el nuevo objeto al final del arreglo
    return nuevaPQRS; // Retorna el objeto creado para confirmación
};


export const actualizarPQRS = (id, updatedFields) => {
    const index = PQRS.findIndex((u) => u.id === parseInt(id));

    if (index !== -1) {
        // Creamos el objeto actualizado manteniendo el ID original e inyectando los cambios
        PQRS[index] = { ...PQRS[index], ...updatedFields };
        return PQRS[index]; // Retorna el objeto ya modificado
    }

    return null; // Retorna null si el ID no existía
};


export const eliminarPQRS = (id) => {
    //con findIndex busca dentro del arreglo y devuelve el indice que le entreguemos en la url, ya que la url recibe los paraetros como texto parseamos como numero y comparamos para que sea igual
    const index = PQRS.findIndex((u) => u.id === parseInt(id));
    //si es indice es diferente a -1, significa que existe
    if (index !== -1) {
        //con .splice modificamos el arreglo e indicamos la posicion y cuantos elementos va a borrar
        PQRS.splice(index, 1); // Modifica el arreglo original en memoria
        return true;
    }
    return false;
};

