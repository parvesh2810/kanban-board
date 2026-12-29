import {registerWidget} from "./registerWidget";
import { Provider } from "react-redux";
import styles from "../../design-system/workspace.css?inline";
import KanbanBoard from "../../features/kanban/KanbanBoard";
import { createBoardStore } from "../../app/store";

registerWidget("hello-cx", styles, onError => (
  <Provider store={createBoardStore(onError)}><KanbanBoard /></Provider>
));
