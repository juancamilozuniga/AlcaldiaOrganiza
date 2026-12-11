
import { Routes, Route } from "react-router-dom";
import Principal from "./Principal";
import Login from "./Login";
import Registro from "./Registro";
import Dashboard from "./Dashboard";
import RecuperarContraseña from "./RecuperarContraseña";

function App() {
    return (
        <Routes>
            <Route path="/" element={<Principal />} />
            <Route path="/login" element={<Login />} />
            <Route path="/registro" element={<Registro />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/recuperar-contrasena" element={<RecuperarContraseña />} />
        </Routes>
    );
}

export default App;
