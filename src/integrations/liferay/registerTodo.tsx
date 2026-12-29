import {Provider} from "react-redux";
import {registerWidget} from "./registerWidget";
import {createTodoStore} from "../../app/todoStore";
import TodoApp from "../../features/todo/TodoApp";
import styles from "../../features/todo/todo.css?inline";

registerWidget("todo-cx", styles, onError => <Provider store={createTodoStore(onError)}><TodoApp /></Provider>);
