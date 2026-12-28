import { type Root, createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import clay from "@clayui/css/lib/css/atlas.css?url";
import styles from "../../design-system/workspace.css?inline";
import KanbanBoard from "../../features/kanban/KanbanBoard";
import { createBoardStore } from "../../app/store";

class HelloCustomElement extends HTMLElement {
  private root: Root | null = null;
  connectedCallback() {
    if (this.root) return;
    const shadow = this.shadowRoot || this.attachShadow({ mode: "open" });
    const style = document.createElement("style");
    style.textContent = styles;
    const theme = document.createElement("link");
    theme.rel = "stylesheet";
    theme.href = clay;
    const mount = document.createElement("div");
    const alert = document.createElement("div");
    alert.setAttribute("role", "alert");
    shadow.replaceChildren(theme, style, alert, mount);
    const store = createBoardStore(() => {
      alert.textContent =
        "Browser storage is unavailable. Changes may be lost when you leave.";
    });
    this.root = createRoot(mount);
    this.root.render(
      <Provider store={store}>
        <KanbanBoard />
      </Provider>,
    );
  }

  disconnectedCallback() {
    this.root?.unmount();
    this.root = null;
  }
}
if (!customElements.get("hello-cx"))
  customElements.define("hello-cx", HelloCustomElement);
