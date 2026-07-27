// Componente principal que define las rutas de la aplicación
import { Routes, Route } from "react-router-dom";

// Layout compartido (Header, Navbar, Footer)
import Layout from "./components/Layout";

// Importación de las páginas
import Inicio from "./pages/Home";
import Cursos from "./pages/Course";
import Contacto from "./pages/Contact";
import AcercaDe from "./pages/About";

function App() {
    return (
        // Definición de todas las rutas de la app
        <Routes>
            {/* Ruta padre: Layout envuelve todas las páginas con Header, Navbar y Footer */}
            <Route path="/" element={<Layout />}>

                {/* Ruta principal (/) - Página de inicio */}
                <Route index element={<Inicio />} />

                {/* Ruta /cursos - Página de oferta académica */}
                <Route path="cursos" element={<Cursos />} />

                {/* Ruta /contacto - Página de información de contacto */}
                <Route path="contacto" element={<Contacto />} />

                {/* Ruta /acercade - Página Acerca de (Misión y Visión) */}
                <Route path="acercade" element={<AcercaDe />} />

            </Route>
        </Routes>
    );
}

export default App;