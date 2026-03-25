const express = require('express');
const sql = require('mssql');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Configuración de conexión a SQL Server
const dbConfig = {
    user: 'sa',
    password: 'Dulce12345678',
    server: 'localhost', 
    database: 'XHUIN_DB',
    options: {
        encrypt: false, // true para Azure
        trustServerCertificate: true 
    }
};

// --- RUTAS ---

// Login Simple
app.post('/api/login', async (req, res) => {
    try {
        let pool = await sql.connect(dbConfig);
        let result = await pool.request()
            .input('u', sql.VarChar, req.body.usuario)
            .input('p', sql.VarChar, req.body.password)
            .query("SELECT * FROM usuarios WHERE usuario = @u AND password = @p");
        
        if (result.recordset.length > 0) {
            res.json({ success: true, message: "Bienvenido" });
        } else {
            res.status(401).json({ success: false, message: "Datos incorrectos" });
        }
    } catch (err) {
        res.status(500).send(err.message);
    }
});

// CRUD Eventos - Obtener todos
app.get('/api/eventos', async (req, res) => {
    try {
        let pool = await sql.connect(dbConfig);
        let result = await pool.request().query("SELECT * FROM eventos");
        res.json(result.recordset);
    } catch (err) {
        res.status(500).send(err.message);
    }
});

// CRUD Eventos - Agregar uno
app.post('/api/eventos', async (req, res) => {
    const { titulo, descripcion, fecha, imagen_url } = req.body;
    try {
        let pool = await sql.connect(dbConfig);
        await pool.request()
            .input('t', sql.VarChar, titulo)
            .input('d', sql.Text, descripcion)
            .input('f', sql.DateTime, fecha)
            .input('i', sql.VarChar, imagen_url)
            .query("INSERT INTO eventos (titulo, descripcion, fecha, imagen_url) VALUES (@t, @d, @f, @i)");
        res.json({ message: "Evento creado" });
    } catch (err) {
        res.status(500).send(err.message);
    }
});

// Iniciar servidor
app.listen(3000, () => {
    console.log("Servidor XHUIN corriendo en http://localhost:3000");
});