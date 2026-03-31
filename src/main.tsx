import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { configureStore } from "@reduxjs/toolkit";
import { Provider } from "react-redux";
import "./index.css";
import App from "./App.tsx";
import { todoSlice } from "./todoSlice.ts";
import { loadingSlice } from "./loadingSlice.ts";

const store = configureStore({
  reducer: {
    todos: todoSlice.reducer,
    loading: loadingSlice.reducer,
  },
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </StrictMode>,
);
