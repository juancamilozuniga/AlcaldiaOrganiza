import { useNavigate } from "react-router-dom";
import { useState } from "react";

function RecuperarContraseña() {

    const navigate = useNavigate();

    const [correo, setCorreo] = useState("");
    const [contrasena, setContrasena] = useState("");
    const [confirmarContrasena, setConfirmarContrasena] = useState("");

    const actualizarContraseña = async () => {

        if (!correo || !contrasena || !confirmarContrasena) {
            alert("Todos los campos son obligatorios");
            return;
        }

        if (contrasena !== confirmarContrasena) {
            alert("Las contraseñas no coinciden");
            return;
        }

        try {

            const respuesta = await fetch("http://localhost:4000/api/recuperar-contrasena", {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    correo,
                    contrasena,
                    confirmarContrasena
                })
            });

            const datos = await respuesta.json();

            if (!respuesta.ok) {
                alert(datos.mensaje);
                return;
            }

            alert(datos.mensaje);

            navigate("/login");

        } catch (error) {
            alert("Error al conectar con el servidor");
        }
    };

    return (
        <div className="container w-50 mx-auto py-4">

            <h1 className="text-center my-4">AlcaldiaOrganiza</h1>
            <h2 className="text-center my-4">Recuperar contraseña</h2>

            <div className="my-3">
                <label className="form-label">correo electronico</label>
                <input
                    type="email"
                    className="form-control rounded-0"
                    placeholder="correo electronico"
                    value={correo}
                    onChange={(e) => setCorreo(e.target.value)}
                />
            </div>

            <div className="my-3">
                <label className="form-label">nueva contraseña</label>
                <input
                    type="password"
                    className="form-control rounded-0"
                    placeholder="nueva contraseña"
                    value={contrasena}
                    onChange={(e) => setContrasena(e.target.value)}
                />
            </div>

            <div className="my-3">
                <label className="form-label">confirmar contraseña</label>
                <input
                    type="password"
                    className="form-control rounded-0"
                    placeholder="confirmar contraseña"
                    value={confirmarContrasena}
                    onChange={(e) => setConfirmarContrasena(e.target.value)}
                />
            </div>

            <button
                onClick={actualizarContraseña}
                className="btn btn-primary d-block mx-auto w-75 my-3 rounded-0"
            >
                actualizar contraseña
            </button>

        </div>
    );
}

export default RecuperarContraseña;