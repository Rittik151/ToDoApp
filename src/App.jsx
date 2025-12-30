import AddTodo from "./Components/AddTodo";
import AppName from "./Components/AppName";
import TodoItems from "./Components/TodoItems";
import "./App.css";
import WelcomeMsg from "./Components/WelcomeMsg";
import TodoItemsContextProvider from "./store/todo-items-store"


function App() {

  return (
    <TodoItemsContextProvider>
      <center className="todo-container">
        <AppName/>
        <AddTodo />
        <WelcomeMsg />
        <TodoItems />
      </center>
    </TodoItemsContextProvider>
  );
}

export default App;
