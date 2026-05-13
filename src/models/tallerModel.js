const db = require('../config/db');

const TallerModel = {
    getAll: async () => {
        const [rows] = await db.query('SELECT * FROM talleres_mecanica');
        return rows;
    },
    
    getById: async (id) => {
        const [rows] = await db.query('SELECT * FROM talleres_mecanica WHERE id = ?', [id]);
        return rows[0];
    },
    
    create: async (data) => {
        const { nombre_taller, direccion, telefono, especialidad, horario, calificacion, activo } = data;
      
        const [result] = await db.query(
            'INSERT INTO talleres_mecanica (nombre_taller, direccion, telefono, especialidad, horario, calificacion, activo) VALUES (?, ?, ?, ?, ?, ?, ?)',
            [nombre_taller, direccion || null, telefono || null, especialidad || null, horario || null, calificacion, activo ? 1 : 0]
        );
        return result.insertId;
    },
    
    update: async (id, data) => {
        const { nombre_taller, direccion, telefono, especialidad, horario, calificacion, activo } = data;

        const [result] = await db.query(
            'UPDATE talleres_mecanica SET nombre_taller=?, direccion=?, telefono=?, especialidad=?, horario=?, calificacion=?, activo=? WHERE id=?',
            [nombre_taller, direccion || null, telefono || null, especialidad || null, horario || null, calificacion, activo ? 1 : 0, id]
        );
        return result.affectedRows;
    },
    
    delete: async (id) => {
        const [result] = await db.query('DELETE FROM talleres_mecanica WHERE id = ?', [id]);
        return result.affectedRows;
    }
};

module.exports = TallerModel;
