import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { establecerFiltro } from '../redux/postsSlice';

function PostFilter() {

    const dispatch = useDispatch();
    const [busqueda, setBusqueda] = useState('');

    const manejarBusqueda = (evento) => {
        evento.preventDefault();
        dispatch(establecerFiltro(busqueda.trim()));
    };

    return (
        <form className="filtro" onSubmit={manejarBusqueda}>

            <input
                id="filtro"
                type="text"
                placeholder="Filtro de Nombre"
                aria-label="Filtro de Nombre"
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
            />

            <button
                id="btn-buscar"
                type="submit"
            >
                Buscar
            </button>

        </form>
    );
}

export default PostFilter;