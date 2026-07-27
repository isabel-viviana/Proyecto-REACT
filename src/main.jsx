// Punto de entrada principal de la aplicación React

import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom"; // Habilita el enrutamiento en la app
import App from "./App";
import "./index.css"; // Estilos globales del proyecto

// Renderiza la app dentro del div#root del index.html
// BrowserRouter envuelve la app para permitir la navegación entre páginas
ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
      <App />
  </BrowserRouter>
);