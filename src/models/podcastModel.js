const db = require('../config/db');

const PodcastModel = {
    getAll: async () => {
        const [rows] = await db.query('SELECT * FROM podcasts_episodios');
        return rows;
    },
    getById: async (id) => {
        const [rows] = await db.query('SELECT * FROM podcasts_episodios WHERE id = ?', [id]);
        return rows[0];
    },
    create: async (data) => {
        const { titulo, descripcion, duracion_segundos, fecha_publicacion, presentador, publicado } = data;
      
        const [result] = await db.query(
            'INSERT INTO podcasts_episodios (titulo, descripcion, duracion_segundos, fecha_publicacion, presentador, publicado) VALUES (?, ?, ?, ?, ?, ?)',
            [titulo, descripcion || null, duracion_segundos, fecha_publicacion, presentador || null, publicado ? 1 : 0]
        );
        return result.insertId;
    },
    update: async (id, data) => {
        const { titulo, descripcion, duracion_segundos, fecha_publicacion, presentador, publicado } = data;
        
        const [result] = await db.query(
            'UPDATE podcasts_episodios SET titulo=?, descripcion=?, duracion_segundos=?, fecha_publicacion=?, presentador=?, publicado=? WHERE id=?',
            [
                titulo, 
                descripcion || null, 
                duracion_segundos, 
                fecha_publicacion, 
                presentador || null, 
                publicado ? 1 : 0,
                id
            ]
        );
        return result.affectedRows;
    },
    delete: async (id) => {
        const [result] = await db.query('DELETE FROM podcasts_episodios WHERE id = ?', [id]);
        return result.affectedRows;
    }
};

module.exports = PodcastModel;
