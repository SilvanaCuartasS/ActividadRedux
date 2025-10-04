import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Task } from "../../Types/toDoType";

type InitialState = {
  tasks: Task[];
};

//Estado inicial
const initialState: InitialState = {
  tasks: [],
};

export const toDoSlice = createSlice({
  name: "toDo",
  initialState,
  reducers: {
    saveTasks: (state, action: PayloadAction<Task>) => {
      state.tasks = [...state.tasks, action.payload];
    },
    editTask: (state, action: PayloadAction<Task>) => {
      const ArrayTasks = state.tasks.map((task) =>
        task.id === action.payload.id ? action.payload : task
      );
      state.tasks = ArrayTasks;
    },
    deleteTask: (state, action: PayloadAction<string>) => {
      const NewArrayTasks = state.tasks.filter(
        (task) => task.id !== action.payload
      );
      state.tasks = NewArrayTasks;
    },
  },
});

export const { saveTasks, editTask, deleteTask } = toDoSlice.actions;

//Exportar el reducer del slice
export default toDoSlice.reducer;