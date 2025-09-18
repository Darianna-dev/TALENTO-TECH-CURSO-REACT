import "./TarjetaProyecto.css";

const handleClick = (titulo, descripcion) => {
    alert(`Explorando: ${titulo} -- ${descripcion}`);
};
const TarjetaProyecto = ({ titulo, descripcion, botonTexto }) => {
    return (
        <div>
            <button className="boton" onClick={() => handleClick(titulo, descripcion)}>
                {botonTexto}
            </button>
        </div>
    );
};

export default TarjetaProyecto;
