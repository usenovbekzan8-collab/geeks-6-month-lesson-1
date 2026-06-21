import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  addTodo,
  deleteTodo,
  toggleTodo,
} from "../store/todo-slice";
import { Button, Input } from "antd";

export const Todo = () => {
  const [text, setText] = useState("");

  const dispatch = useDispatch();

  const todos = useSelector(
    (state) => state.todos.todos
  );

  const handleAddTodo = () => {
    if (text.trim() === "") return;

    dispatch(addTodo(text));

    setText("");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Todo List</h1>

      <Input
        type="text"
        placeholder="Введите задачу"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <Button onClick={handleAddTodo}>
        Добавить
      </Button>

      {todos.map((todo) => (
        <div
          key={todo.id}
          style={{
            display: "flex",
            gap: "10px",
            marginTop: "10px",
            alignItems: "center",
          }}
        >
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={() =>
              dispatch(toggleTodo(todo.id))
            }
          />

          <p
            style={{
              textDecoration: todo.completed
                ? "line-through"
                : "none",
            }}
          >
            {todo.text}
          </p>

          <Button
            onClick={() =>
              dispatch(deleteTodo(todo.id))
            }
          >
            Удалить
          </Button>
        </div>
      ))}
    </div>
  )
}