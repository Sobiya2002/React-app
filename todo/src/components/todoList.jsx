import {useSelector, useDispatch} from 'react-redux';
import {deleteTodo} from './todoSlice';

const TodoList = () => {
    const todos = useSelector((state) => state.todos);
    const dispatch = useDispatch();

    const handleDelete = (id) => {
        dispatch(deleteTodo(id));
    };

    if(todos.length === 0){
        return <p>No todos available. Please add some tasks.</p>;
    }

    return (
        <ul>
            {todos.map((todo) => (
                <li key={todo.id} style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px'}}>
                    <span>{todo.text}</span>
                    <button onClick={() => handleDelete(todo.id)} style={{marginLeft: '16px'}}>Delete</button>
                </li>
            ))}
        </ul>
    );
};

export default TodoList;    