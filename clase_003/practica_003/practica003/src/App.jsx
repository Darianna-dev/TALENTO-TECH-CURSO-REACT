import EquipoTalentoLab from "./components/EquipoTalentoLab/EquipoTalentoLab";
import "./App.css";
import woman from "./assets/woman.png";
import man from "./assets/man.png";
import TarjetaProyecto from "./components/TarjetaProyecto/TarjetaProyecto";
import GaleriaIntereses from "./components/GaleriaIntereses/GaleriaIntereses";

const equipo = [
    { nombre: "Silvia", rol: "Product Owner", imagen: woman },
    { nombre: "Luis", rol: "Diseñador UX/UI", imagen: man },
    { nombre: "Matías", rol: "Desarrollador", imagen: man },
    { nombre: "Sabrina", rol: "Desarrolladora", imagen: woman },
];

const intereses = ["React", "JavaScript", "APIs", "Diseño UX", "Node.js"];
function App() {
    return (
        <>
            <h1>Equipo de Talento Lab</h1>
            <EquipoTalentoLab equipo={equipo} />
            <TarjetaProyecto
                titulo="Mi Plataforma de Gestión"
                descripcion="Una herramienta para optimizar la gestión de equipos."
                botonTexto="Explorar Proyecto"
            />
            <GaleriaIntereses intereses={intereses} />
        </>
    );
}

export default App;
