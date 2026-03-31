import { useDispatch } from "react-redux";
import { deleteTodo, markTodoAsCompleted } from "./thunks";

import styled from "styled-components";

const getBackgroundColor = ({ important }) => {
  if (important) {
    return "background-color: yellow;";
  } else {
    return "background-color: dark-gray;";
  }
};

const CardContainer = styled.div`
  ${getBackgroundColor}
  border-radius: 10px;
  box-shadow: 0 2px 5px rgba(100, 100, 100, 0.5);
  padding: 16px;
`;

const TodoListItem = ({ todo }) => {
  const dispatch = useDispatch();

  return (
    <CardContainer important={todo.text.endsWith("!")}>
      <h3>{todo.text}</h3>
      {todo.isCompleted && <p>Complete!</p>}
      {todo.isCompleted ? (
        <button onClick={() => dispatch(deleteTodo(todo.id))}>
          Delete Item
        </button>
      ) : (
        <button onClick={() => dispatch(markTodoAsCompleted(todo.id))}>
          Mark as Completed
        </button>
      )}
    </CardContainer>
  );
};

export default TodoListItem;
