import {useState} from 'react';
import {useDispatch} from 'react-redux';
import {addTodo} from './todoSlice';

const AddTodo = () => {
    const [text, setText] = useState('');
    const dispatch = useDispatch();

    const handleAdd = e => {
        e.preventDefault();
        if(!text.trim()) return;
        dispatch(addTodo(text));
        setText('');
    };

    return (
        <form onSubmit={handleAdd} style={{marginBottom: '16px'}}>
            <input 
                type="text" 
                value={text} 
                onChange={e => setText(e.target.value)} 
                placeholder="Enter todo item" 
                style={{padding: '8px', width: '70%', marginRight: '8px'}}
            />
            <button type="submit" style={{padding: '8px 16px'}}>Add Todo</button>
        </form>
    );
};

export default AddTodo; 