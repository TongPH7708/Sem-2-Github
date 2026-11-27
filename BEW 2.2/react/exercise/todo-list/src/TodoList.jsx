import TodoItem from "./TodoItem";

export default function TodoList({ todoList, toggleIsCompleted }) {
    return (
        <ul className="list-group">
            {todoList.map((task, index) => (
                <TodoItem key={index} {...task} toggleIsCompleted={toggleIsCompleted} />
            ))}
        </ul>
    );
}
