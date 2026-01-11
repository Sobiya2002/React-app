import {createSlice, nanoid} from '@reduxjs/toolkit'

const initialState = [];

const todoslice = createSlice({
    name: 'todos',
    initialState,
    reducers: {
        addTodo: {
            reducer (state,action){
                state.push(action.payload);
            },
            prepare (text){
                return {
                    payload:{
                        id: nanoid(),
                        text,
                        completed: false,
                    }
                }
            }
        },
        deleteTodo(state,action){
            const id = action.payload;
            const index = state.findIndex(todo => todo.id === id);
            if(index !== -1){
                state.splice(index,1);
            }
        }
    }
})

export const {addTodo, deleteTodo} = todoslice.actions;

export default todoslice.reducer;