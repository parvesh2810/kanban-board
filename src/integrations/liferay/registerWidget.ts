import type { ReactNode } from "react";
import { type Root, createRoot } from "react-dom/client";
import clay from "@clayui/css/lib/css/atlas.css?url";

export function registerWidget(tag: string, styles: string, render: (onError: () => void) => ReactNode) {
  if (customElements.get(tag)) return;
class WidgetElement extends HTMLElement {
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
    this.root = createRoot(mount);
    this.root.render(render(() => {
      alert.textContent = "Browser storage is unavailable. Changes may be lost when you leave.";
    }));
  }

  disconnectedCallback() {
    this.root?.unmount();
    this.root = null;
  }
}
  customElements.define(tag, WidgetElement);
}
