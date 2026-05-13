const PodcastModel = require('../models/podcastModel');

const createPodcast = async (req, res) => {
    try {
        const { titulo, descripcion, duracion_segundos, fecha_publicacion, presentador, publicado } = req.body;

        if (!titulo || duracion_segundos === undefined || !fecha_publicacion) {
            return res.status(400).json({ error: 'Faltan campos obligatorios: titulo, duracion_segundos o fecha_publicacion.' });
        }

        if (duracion_segundos < 0) {
            return res.status(400).json({ error: 'La duracion_segundos no puede ser un valor negativo.' });
        }

        const nuevoPodcast = { titulo, descripcion, duracion_segundos, fecha_publicacion, presentador, publicado };
        const insertId = await PodcastModel.create(nuevoPodcast);
        res.status(201).json({ message: 'Podcast creado exitosamente', id: insertId });
    } catch (error) {
        res.status(500).json({ error: 'Error interno al crear el podcast.', detalle: error.message });
    }
};

const getPodcasts = async (req, res) => {
    try {
        const podcasts = await PodcastModel.getAll();
        res.status(200).json(podcasts);
    } catch (error) {
        res.status(500).json({ error: 'Error al obtener los podcasts.' });
    }
};

const getPodcastById = async (req, res) => {
    try {
        const podcast = await PodcastModel.getById(req.params.id);
        if (!podcast) {
            return res.status(404).json({ message: 'Podcast no encontrado.' });
        }
        res.status(200).json(podcast);
    } catch (error) {
        res.status(500).json({ error: 'Error al obtener el podcast.' });
    }
};

const updatePodcast = async (req, res) => {
    try {
        const { titulo, descripcion, duracion_segundos, fecha_publicacion, presentador, publicado } = req.body;

        if (!titulo || duracion_segundos === undefined || !fecha_publicacion) {
            return res.status(400).json({ error: 'Faltan campos obligatorios para actualizar.' });
        }

        if (duracion_segundos < 0) {
            return res.status(400).json({ error: 'La duracion_segundos no puede ser un valor negativo.' });
        }

        const podcastEditado = { titulo, descripcion, duracion_segundos, fecha_publicacion, presentador, publicado };
        const affectedRows = await PodcastModel.update(req.params.id, podcastEditado);

        if (affectedRows === 0) {
            return res.status(404).json({ message: 'Podcast no encontrado o los datos son identicos.' });
        }
        res.status(200).json({ message: 'Podcast actualizado correctamente.' });
    } catch (error) {
        res.status(500).json({ error: 'Error al actualizar el podcast.' });
    }
};

const deletePodcast = async (req, res) => {
    try {
        const affectedRows = await PodcastModel.delete(req.params.id);
        if (affectedRows === 0) {
            return res.status(404).json({ message: 'Podcast no encontrado.' });
        }
        res.status(200).json({ message: 'Podcast eliminado correctamente.' });
    } catch (error) {
        res.status(500).json({ error: 'Error al eliminar el podcast.' });
    }
};

module.exports = {
    createPodcast,
    getPodcasts,
    getPodcastById,
    updatePodcast,
    deletePodcast
};
