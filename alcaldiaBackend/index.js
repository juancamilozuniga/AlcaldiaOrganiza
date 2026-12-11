
const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "Juanca1995",
    database: "alcaldiao"
});

db.connect((err) => {
    if (err) {
        console.log("Error al conectar:", err);
        return;
    }
    console.log("Conectado a MySQL");
});

app.get("/", (req, res) => {
    res.send("Servidor funcionando");
});

// REGISTRAR USUARIO

// INICIAR SESIÓN
app.post("/api/login", (req, res) => {
    const { correo, contrasena } = req.body;

    db.query(
        "SELECT id, nombre, correo FROM usuarios WHERE correo = ? AND contrasena = ?",
        [correo, contrasena],
        (err, result) => {
            if (err) {
                return res.status(500).json({ error: err.message });
            }

            if (result.length === 0) {
                return res.status(401).json({
                    error: "Correo o contraseña incorrectos"
                });
            }

            res.json({
                mensaje: "Inicio de sesión correcto",
                usuario: result[0]
            });
        }
    );
});

app.post("/api/registro", (req, res) => {
    const { nombre, correo, contrasena } = req.body;

    db.query(
        "INSERT INTO usuarios (nombre, correo, contrasena) VALUES (?, ?, ?)",
        [nombre, correo, contrasena],
        (err, result) => {
            if (err) {
                return res.status(500).json({ error: err.message });
            }
            res.json({ mensaje: "Usuario registrado", id: result.insertId });
        }
    );
});

// ACTUALIZAR USUARIO
app.put("/api/usuarios/:id", (req, res) => {
    const { id } = req.params;
    const { correo, contrasena } = req.body;

    db.query(
        "UPDATE usuarios SET correo = ?, contrasena = ? WHERE id = ?",
        [correo, contrasena, id],
        (err, result) => {
            if (err) {
                return res.status(500).json({ error: err.message });
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({ mensaje: "Usuario no encontrado o sin cambios" });
            }

            res.json({ mensaje: "Usuario actualizado correctamente" });
        }
    );
});

// ELIMINAR USUARIO
app.delete("/api/usuarios/:id", (req, res) => {
    const { id } = req.params;

    db.query(
        "DELETE FROM usuarios WHERE id = ?",
        [id],
        (err, result) => {
            if (err) {
                return res.status(500).json({ error: err.message });
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({ mensaje: "Usuario no encontrado" });
            }

            res.json({ mensaje: "Usuario eliminado correctamente" });
        }
    );
});

// RECUPERAR CONTRASEÑA
app.put("/api/recuperar-contrasena", (req, res) => {
    const { correo, contrasena, confirmarContrasena } = req.body;

    if (!correo || !contrasena || !confirmarContrasena) {
        return res.status(400).json({
            mensaje: "Todos los campos son obligatorios"
        });
    }

    if (contrasena !== confirmarContrasena) {
        return res.status(400).json({
            mensaje: "Las contraseñas no coinciden"
        });
    }

    db.query(
        "SELECT id FROM usuarios WHERE correo = ?",
        [correo],
        (err, result) => {
            if (err) {
                return res.status(500).json({ error: err.message });
            }

            if (result.length === 0) {
                return res.status(404).json({
                    mensaje: "El correo electrónico no está registrado"
                });
            }

            db.query(
                "UPDATE usuarios SET contrasena = ? WHERE correo = ?",
                [contrasena, correo],
                (err) => {
                    if (err) {
                        return res.status(500).json({ error: err.message });
                    }

                    res.json({
                        mensaje: "Contraseña actualizada correctamente"
                    });
                }
            );
        }
    );
});

app.listen(4000, () => {
    console.log("Servidor en http://localhost:4000");
});
