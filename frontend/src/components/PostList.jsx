import { useDispatch, useSelector } from 'react-redux';
import { borrarPost } from '../redux/postsSlice';

function PostList() {

    const dispatch = useDispatch();

    const { lista, filtro } = useSelector(
        (state) => state.posts
    );

    const postsFiltrados = lista.filter((post) =>
        post.nombre.toLowerCase().includes(
            filtro.toLowerCase()
        )
    );

    const manejarEliminar = (id) => {
        dispatch(borrarPost(id));
    };

    return (
        <div className="lista-posts">

            <table id="tabla-posts">

                <thead>
                    <tr>
                        <th>Nombre</th>
                        <th>Descripción</th>
                        <th>Acción</th>
                    </tr>
                </thead>

                <tbody>

                    {postsFiltrados.map((post) => (
                        <tr key={post.id}>

                            <td>{post.nombre}</td>

                            <td>{post.descripcion}</td>

                            <td>
                                <button
                                    id={`eliminar-${post.id}`}
                                    className="btn-eliminar"
                                    onClick={() => manejarEliminar(post.id)}
                                >
                                    Eliminar
                                </button>
                            </td>

                        </tr>
                    ))}

                    {postsFiltrados.length === 0 && (
                        <tr>
                            <td colSpan="3">
                                No se encontraron publicaciones
                            </td>
                        </tr>
                    )}

                </tbody>

            </table>

        </div>
    );
}

export default PostList;