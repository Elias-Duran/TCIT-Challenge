import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { agregarPost } from '../redux/postsSlice';

function PostForm() {

    const dispatch = useDispatch();

    const [nombre, setNombre] = useState('');
    const [descripcion, setDescripcion] = useState('');
    const [guardando, setGuardando] = useState(false);

    const manejarEnvio = async (evento) => {

        evento.preventDefault();

        if (!nombre.trim() || !descripcion.trim() || guardando) {
            return;
        }

        const nuevoPost = {
            nombre: nombre.trim(),
            descripcion: descripcion.trim()
        };

        setGuardando(true);

        const resultado = await dispatch(agregarPost(nuevoPost));

        if (agregarPost.fulfilled.match(resultado)) {
            setNombre('');
            setDescripcion('');
        }

        setGuardando(false);
    };

    return (
        <form className="formulario" onSubmit={manejarEnvio}>

            <input
                id="nombre"
                type="text"
                placeholder="Nombre"
                aria-label="Nombre"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                maxLength={255}
                disabled={guardando}
                required
            />

            <input
                id="descripcion"
                type="text"
                placeholder="Descripción"
                aria-label="Descripción"
                value={descripcion}
                onChange={(e) => setDescripcion(e.target.value)}
                disabled={guardando}
                required
            />

            <button
                id="btn-crear"
                type="submit"
                disabled={guardando}
            >
                {guardando ? 'Guardando...' : 'Crear'}
            </button>

        </form>
    );
}

export default PostForm;