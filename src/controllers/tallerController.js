const TallerModel = require('../models/tallerModel');

const calificacionValida = (calificacion) => {
    const calificacionTexto = String(calificacion);
    return /^\d+(\.\d{1,2})?$/.test(calificacionTexto) && calificacion >= 0 && calificacion <= 5;
};

const createTaller = async (req, res) => {
    try {
        const { nombre_taller, direccion, telefono, especialidad, horario, calificacion, activo } = req.body;

        if (!nombre_taller || calificacion === undefined) {
            return res.status(400).json({ error: 'Faltan campos obligatorios: nombre_taller o calificacion.' });
        }

        if (!calificacionValida(calificacion)) {
            return res.status(400).json({ error: 'La calificacion debe estar entre 0 y 5 y tener maximo dos decimales.' });
        }

        const nuevoTaller = { nombre_taller, direccion, telefono, especialidad, horario, calificacion, activo };
        const insertId = await TallerModel.create(nuevoTaller);
        res.status(201).json({ message: 'Taller creado exitosamente', id: insertId });
    } catch (error) {
        res.status(500).json({ error: 'Error interno al crear el taller.', detalle: error.message });
    }
};

const getTalleres = async (req, res) => {
    try {
        const talleres = await TallerModel.getAll();
        res.status(200).json(talleres);
    } catch (error) {
        res.status(500).json({ error: 'Error al obtener los talleres.' });
    }
};

const getTallerById = async (req, res) => {
    try {
        const taller = await TallerModel.getById(req.params.id);
        if (!taller) {
            return res.status(404).json({ message: 'Taller no encontrado.' });
        }
        res.status(200).json(taller);
    } catch (error) {
        res.status(500).json({ error: 'Error al obtener el taller.' });
    }
};

const updateTaller = async (req, res) => {
    try {
        const { nombre_taller, direccion, telefono, especialidad, horario, calificacion, activo } = req.body;

        if (!nombre_taller || calificacion === undefined) {
            return res.status(400).json({ error: 'Faltan campos obligatorios para actualizar.' });
        }

        if (!calificacionValida(calificacion)) {
            return res.status(400).json({ error: 'La calificacion debe estar entre 0 y 5 y tener maximo dos decimales.' });
        }

        const tallerEditado = { nombre_taller, direccion, telefono, especialidad, horario, calificacion, activo };
        const affectedRows = await TallerModel.update(req.params.id, tallerEditado);

        if (affectedRows === 0) {
            return res.status(404).json({ message: 'Taller no encontrado o los datos son identicos.' });
        }
        res.status(200).json({ message: 'Taller actualizado correctamente.' });
    } catch (error) {
        res.status(500).json({ error: 'Error al actualizar el taller.' });
    }
};

const deleteTaller = async (req, res) => {
    try {
        const affectedRows = await TallerModel.delete(req.params.id);
        if (affectedRows === 0) {
            return res.status(404).json({ message: 'Taller no encontrado.' });
        }
        res.status(200).json({ message: 'Taller eliminado correctamente.' });
    } catch (error) {
        res.status(500).json({ error: 'Error al eliminar el taller.' });
    }
};

module.exports = {
    createTaller,
    getTalleres,
    getTallerById,
    updateTaller,
    deleteTaller
};
