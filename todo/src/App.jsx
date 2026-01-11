import AddTodo from './components/addTodo';
import TodoList from './components/todoList';

const App = () => {
    return (
        <div style ={{maxWidth: 480, margin: "40 px auto", fontFamily: "system-ui", textAlign: "center"}}>
            <h1>Todo App</h1>
            <AddTodo />
            <TodoList />
        </div>
    );
};

export default App;