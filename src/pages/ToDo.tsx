// useSelector: para traer valores del slice
// useDispatch: para lanzar las acciones que cambian los valores del slice

import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "../redux/store";
import { saveTasks, editTask, deleteTask } from "../redux/slices/toDoSlice";
import { useState } from "react";
import type { Task } from "../Types/toDoType";
import "../pages/ToDOStyles.css";

const ToDo = () => {
  const dispatch = useDispatch();
  const [inputTitleValue, setInputTitleValue] = useState<string>("");
  const [inputDescriptionValue, setInputDescriptionValue] =
    useState<string>("");
  //Guarda el id de la tarea que se está editando actualmente
  const [editingId, setEditingId] = useState<string | null>(null);

  // state -> estado global
  // toDo -> toDoSlice (nombre del slice) con el que lo reconoce
  // name -> propiedad del slice

  const tasks = useSelector((state: RootState) => state.toDo.tasks);

  const handleTask = () => {
    if (editingId) {
      dispatch(
        editTask({
          id: editingId,
          title: inputTitleValue,
          description: inputDescriptionValue,
        })
      );
      setEditingId(null);
    } else {
      const id = Date.now().toString();
      dispatch(
        saveTasks({
          id,
          title: inputTitleValue,
          description: inputDescriptionValue,
        })
      );
    }

    setInputTitleValue("");
    setInputDescriptionValue("");
  };

  const handleEditClick = (task: Task) => {
    setEditingId(task.id);
    setInputTitleValue(task.title);
    setInputDescriptionValue(task.description);
  };

  return (
    <div className="todo-container">
      <h2> To Do List</h2>
      <input
        type="text"
        value={inputTitleValue}
        placeholder="Task Title"
        onChange={(e) => setInputTitleValue(e.target.value)}
      />
      <input
        type="text"
        value={inputDescriptionValue}
        placeholder="Task Description"
        onChange={(e) => setInputDescriptionValue(e.target.value)}
      />
      <button onClick={handleTask}>
        {editingId ? "Update Task" : "Add Task"}
      </button>
      {editingId && (
        <button
          onClick={() => {
            setEditingId(null);
            setInputTitleValue("");
            setInputDescriptionValue("");
          }}
        >
          Cancel Edit
        </button>
      )}

      <div className="task-list">
        {tasks.length === 0 ? (
          <p className="empty-message">Nothing to see here yet, add a task!</p>
        ) : (
          <ul>
            {tasks.map((task) => (
              <li key={task.id}>
                <h3>{task.title}</h3>
                <p>{task.description}</p>
                <div>
                  <button onClick={() => handleEditClick(task)}>
                    Edit task
                  </button>
                  <button onClick={() => dispatch(deleteTask(task.id))}>
                    Delete task
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default ToDo;