import { hydrateRoot } from "react-dom/client";
import { App } from "./App";
import "./style.css";

const lang = document.documentElement.lang === "en" ? "en" : "pt-BR";
hydrateRoot(document.getElementById("root")!, <App lang={lang} />);
