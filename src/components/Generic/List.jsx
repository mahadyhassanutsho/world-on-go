import { use } from "react";
import "./List.css";

export default function List({ promise, component: Component, propName }) {
  const items = use(promise);

  return (
    <ul className="generic-list">
      {items.map((item, i) => (
        <li key={i}>{Component && <Component {...{ [propName]: item }} />}</li>
      ))}
    </ul>
  );
}
