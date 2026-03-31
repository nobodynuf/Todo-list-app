import NewTodoForm from "./NewTodoForm";
import TodoListItem from "./TodoListItem";
import { useSelector } from "react-redux";
import {
  getCompletedTodos,
  getIncompletedTodos,
  getTodosLoading,
} from "./selectors";

const TodoList = () => {
  const todosAreLoading = useSelector(getTodosLoading);
  const completedTodos = useSelector(getCompletedTodos);
  const incompletedTodos = useSelector(getIncompletedTodos);

  return (
    <div>
      <h1>My Todos</h1>
      <NewTodoForm />
      {todosAreLoading ? (
        <p>Todos are loading </p>
      ) : (
        <>
          <h2>Completed:</h2>
          {completedTodos.map((todo, index) => (
            <TodoListItem todo={todo} key={todo.id} />
          ))}
          <h2>Incomplete:</h2>

          {incompletedTodos.map((todo, index) => (
            <TodoListItem todo={todo} key={todo.id} />
          ))}
        </>
      )}
    </div>
  );
};
export default TodoList;
