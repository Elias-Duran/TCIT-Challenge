import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { cargarPosts } from './redux/postsSlice';

import PostForm from './components/PostForm';
import PostList from './components/PostList';
import PostFilter from './components/PostFilter';

import './App.css';

function App() {

    const dispatch = useDispatch();

    const { estado, error } = useSelector(
        (state) => state.posts
    );

    useEffect(() => {
        dispatch(cargarPosts());
    }, [dispatch]);

    return (
        <main className="contenedor">

            {error && (
                <p className="error" role="alert">
                    {error}
                </p>
            )}

            {estado === 'cargando' && (
                <p>Cargando publicaciones...</p>
            )}

            {estado === 'completado' && (
                <>
                    <PostFilter />
                    <PostList />
                    <PostForm />
                </>
            )}

        </main>
    );
}

export default App;