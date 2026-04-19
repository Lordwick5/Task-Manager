import { createContext, useContext, useReducer, useEffect } from "react";

const TaskContext = createContext(null);

const initialState = {
  tasks: [],
};

function taskReducer(state, action) {
  switch (action.type) {
    case "ADD_TASK":
      return {
        ...state,
        tasks: [...state.tasks, action.payload],
      };

    case "DELETE_TASK":
      return {
        ...state,
        tasks: state.tasks.filter((t) => t.id !== action.payload),
      };

    case "TOGGLE_TASK":
      return {
        ...state,
        tasks: state.tasks.map((t) => (t.id === action.payload ? { ...t, done: !t.done } : t)),
      };

    default:
      return state;
  }
}

export function TaskProvider({ children }) {
  const saved = localStorage.getItem("tasks");
  const loadedState = saved ? { tasks: JSON.parse(saved) } : initialState;

  const [state, dispatch] = useReducer(taskReducer, loadedState);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(state.tasks));
  }, [state.tasks]);

  function addTask(task) {
    dispatch({
      type: "ADD_TASK",
      payload: {
        id: Date.now(),
        title: task.title,
        priority: task.priority,
        done: false,
        createdAt: new Date().toLocaleDateString(),
      },
    });
  }

  function deleteTask(id) {
    dispatch({ type: "DELETE_TASK", payload: id });
  }

  function toggleTask(id) {
    dispatch({ type: "TOGGLE_TASK", payload: id });
  }

  return (
    <TaskContext.Provider value={{ state, addTask, deleteTask, toggleTask }}>
      {children}
    </TaskContext.Provider>
  );
}

export function useTasks() {
  return useContext(TaskContext);
}
