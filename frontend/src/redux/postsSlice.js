import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

import {
    obtenerPosts,
    crearPost,
    eliminarPost
} from '../services/postService';

// GET - Obtener publicaciones
export const cargarPosts = createAsyncThunk(
    'posts/cargarPosts',
    async () => {
        return await obtenerPosts();
    },
    {
        condition: (_, { getState }) => {
            return getState().posts.estado === 'inicial';
        }
    }
);

// POST - Crear publicación
export const agregarPost = createAsyncThunk(
    'posts/agregarPost',
    async (post) => {
        return await crearPost(post);
    }
);

// DELETE - Eliminar publicación
export const borrarPost = createAsyncThunk(
    'posts/borrarPost',
    async (id) => {
        return await eliminarPost(id);
    }
);

// Estado inicial
const initialState = {
    lista: [],
    filtro: '',
    estado: 'inicial',
    error: null
};

// Configuración del estado de publicaciones
const postsSlice = createSlice({
    name: 'posts',
    initialState,

    reducers: {

        // Filtrar publicaciones por nombre
        establecerFiltro: (state, action) => {
            state.filtro = action.payload;
        }
    },

    extraReducers: (builder) => {
        builder

            // GET
            .addCase(cargarPosts.pending, (state) => {
                state.estado = 'cargando';
                state.error = null;
            })

            .addCase(cargarPosts.fulfilled, (state, action) => {
                state.estado = 'completado';
                state.lista = action.payload;
            })

            .addCase(cargarPosts.rejected, (state, action) => {
                state.estado = 'error';
                state.error = action.error.message;
            })

            // POST
            .addCase(agregarPost.pending, (state) => {
                state.error = null;
            })

            .addCase(agregarPost.fulfilled, (state, action) => {
                state.lista.push(action.payload);
            })

            .addCase(agregarPost.rejected, (state, action) => {
                state.error = action.error.message;
            })

            // DELETE
            .addCase(borrarPost.pending, (state) => {
                state.error = null;
            })

            .addCase(borrarPost.fulfilled, (state, action) => {
                state.lista = state.lista.filter(
                    post => post.id !== action.payload.id
                );
            })

            .addCase(borrarPost.rejected, (state, action) => {
                state.error = action.error.message;
            });
    }
});

export const { establecerFiltro } = postsSlice.actions;

export default postsSlice.reducer;