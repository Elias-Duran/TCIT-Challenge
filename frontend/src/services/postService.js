const API_URL = 'http://localhost:3000/posts';

// GET - Obtener todas las publicaciones
export const obtenerPosts = async () => {

    const response = await fetch(API_URL);

    if (!response.ok) {
        throw new Error('Error al obtener las publicaciones');
    }

    return await response.json();
};

// POST - Crear una publicación
export const crearPost = async (post) => {

    const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(post)
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.mensaje || 'Error al crear la publicación');
    }

    return data;
};

// DELETE - Eliminar una publicación
export const eliminarPost = async (id) => {

    const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.mensaje || 'Error al eliminar la publicación');
    }

    return data;
};