
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

function Login() {

    const navigate = useNavigate();
    const [alcaldia, setAlcaldia] = useState("");
    const [correo, setCorreo] = useState("");
    const [contrasena, setContrasena] = useState("");
    const [error, setError] = useState("");

    async function iniciarSesion() {
        try {
            const res = await fetch("http://localhost:4000/api/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ correo, contrasena })
            });

            const data = await res.json();

            if (!res.ok) {
                setError(data.error);
                return;
            }

            sessionStorage.setItem("usuario", JSON.stringify(data.usuario));

            setError("");
            navigate("/dashboard");

        } catch (err) {
            console.log("Error:", err);
        }
    }

    return (
        <>
            <div className="container w-50 mx-auto py-4">

                <div className="text-center">
                    <h1 className="text-center text-justify">
                        Tu espacio de trabajo
                    </h1>

                    <h2>Inicia sesión en tu cuenta  AlcaldiaOrganiza</h2>
                </div>

                <div>
                    <p className="text-center my-3 rounded-0">correo electronico</p>

                    <input
                        type="email"
                        className="form-control w-75 mx-auto my-3 rounded-0"
                        placeholder="escribe tu direccion de correo electronico "
                        value={correo}
                        onChange={(e) => setCorreo(e.target.value)}
                    />

                    <div>
                        <p className="text-center my-3 rounded-0">contraseña</p>

                        <input
                            type="password"
                            className="form-control w-75 mx-auto my-3 rounded-0"
                            placeholder="contraseña"
                            value={contrasena}
                            onChange={(e) => setContrasena(e.target.value)}
                        />
                    </div>

                    {error && (
                        <p className="text-danger text-center w-75 mx-auto">
                            {error}
                        </p>
                    )}

                    <p className="w-75 mx-auto my-3 text-center border-0 rounded-0">
                        Consejo: Utiliza tu correo electrónico de trabajo (si lo tienes) para que a tu equipo le resulte más fácil unirse a ti en AlcaldiaOrganiza.
                    </p>

                    <button
                        type="button"
                        data-bs-toggle="modal"
                        data-bs-target="#modalAlcaldia"
                        className="btn btn-primary d-block mx-auto text-white w-75"
                    >
                        continuar
                    </button>

                    <button
                        onClick={() => navigate("/recuperar-contrasena")}
                        className="w-75 d-block mx-auto my-3 text-center border-0 rounded-0"
                    >
                        olvidaste tu contraseña?
                    </button>

                    <br />

                </div>

                <div className="w-50 mx-auto">

                    <div className="row g-3 mb-3">

                        <div className="col-4">
                            <button type="button" className="btn bg-white w-100 d-flex flex-column align-items-center gap-2 py-1 border rounded-3 shadow-sm text-dark">
                                <svg width="28" height="28" viewBox="0 0 48 48">
                                    <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
                                    <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
                                    <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
                                    <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
                                </svg>
                                <span>Google</span>
                            </button>
                        </div>

                        <div className="col-4">
                            <button type="button" className="btn bg-light w-100 d-flex flex-column align-items-center gap-2 py-1 border rounded-3 shadow-sm text-dark">
                                <i className="bi bi-openai fs-3"></i>
                                <span>ChatGPT</span>
                            </button>
                        </div>

                        <div className="col-4">
                            <button type="button" className="btn bg-white w-100 d-flex flex-column align-items-center gap-2 py-1 border rounded-3 shadow-sm text-dark">
                                <i className="bi bi-apple fs-3"></i>
                                <span>Apple</span>
                            </button>
                        </div>

                    </div>

                    <div className="row g-3">

                    </div>
                </div>

                <p className="text-center">
                    ¿Eres un usuario nuevo?
                    <Link to="/registro">
                        <button className="btn btn-sm btn-outline-secondary px-2">
                            registrate
                        </button>
                    </Link>
                </p>

                <div className="d-flex align-items-center justify-content-center gap-2 my-3">

                    <p className="form-control w-100 mx-auto text-center border-0 rounded-0 mb-0">
                        Al continuar, confirmas que entiendes y aceptas los Términos y condiciones y la Política de privacidad.
                    </p>

                    <input
                        className="form-check-input mt-0"
                        type="checkbox"
                        id="terminos"
                    />

                </div>
            </div>

            <div className="modal fade" id="modalAlcaldia" tabIndex="-1" aria-hidden="true">
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content">

                        <div className="modal-header">
                            <h5 className="modal-title">Selecciona una alcaldía</h5>
                            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Cerrar"></button>
                        </div>

                        <div className="modal-body">

                            <div className="form-check mb-3">
                                <input
                                    className="form-check-input"
                                    type="checkbox"
                                    checked={alcaldia === "alcaldia1"}
                                    onChange={() => setAlcaldia(alcaldia === "alcaldia1" ? "" : "alcaldia1")}
                                    id="alcaldia1"
                                />
                                <label className="form-check-label" htmlFor="alcaldia1">
                                    Alcaldía 1
                                </label>
                            </div>

                            <div className="form-check mb-3">
                                <input
                                    className="form-check-input"
                                    type="checkbox"
                                    checked={alcaldia === "alcaldia2"}
                                    onChange={() => setAlcaldia(alcaldia === "alcaldia2" ? "" : "alcaldia2")}
                                    id="alcaldia2"
                                />
                                <label className="form-check-label" htmlFor="alcaldia2">
                                    Alcaldía 2
                                </label>
                            </div>

                            <div className="form-check mb-3">
                                <input
                                    className="form-check-input"
                                    type="checkbox"
                                    checked={alcaldia === "alcaldia3"}
                                    onChange={() => setAlcaldia(alcaldia === "alcaldia3" ? "" : "alcaldia3")}
                                    id="alcaldia3"
                                />
                                <label className="form-check-label" htmlFor="alcaldia3">
                                    Alcaldía 3
                                </label>
                            </div>

                        </div>

                        <div className="modal-footer">
                            <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">
                                Cancelar
                            </button>

                            <button
                                type="button"
                                className="btn btn-primary"
                                disabled={!alcaldia}
                                data-bs-dismiss="modal"
                                onClick={iniciarSesion}
                            >
                                Continuar
                            </button>
                        </div>

                    </div>
                </div>
            </div>
        </>
    );
}

export default Login;
