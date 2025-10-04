// Configiración del estado global de la aplicación

import { configureStore } from "@reduxjs/toolkit";
import toDoSlice from "./slices/toDoSlice";

export const store = configureStore({
  reducer: {
    toDo: toDoSlice,
  },
});

// Tipados del store

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;