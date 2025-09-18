import React from "react";
import "./EquipoTalentoLab.css";

const EquipoTalentoLab = ({ equipo }) => {
    return (
        <>
            <section className="team-container">
                {equipo.map(({ nombre, rol, imagen }, index) => (
                    <div className="card" key={index}>
                        <img className="image" src={imagen} alt={nombre} />
                        <h3 className="name">{nombre}</h3>
                        <p className="role">{rol}</p>
                    </div>
                ))}
            </section>
        </>
    );
};

// const EquipoTalentoLab = ({ equipo }) => {
//     const { nombre, rol, imagen } = equipo;
//     return (
//         <>
//             {equipo.map((miembro, index) => (
//                 <div className="card" key={index}>
//                     <img src={miembro.imagen} alt={miembro.nombre} />
//                     <h3>{miembro.nombre}</h3>
//                     <p>{miembro.rol}</p>
//                 </div>
//             ))}
//         </>
//     );
// };

// export default EquipoTalentoLab;

// className="card"
//   <img className="img" src={imagen} alt={nombre} />
//             <h3>{nombre}</h3>
//             <p>{rol}</p>

export default EquipoTalentoLab;
