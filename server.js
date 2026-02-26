const express = require('express');
const cors = require('cors');
const { ecoCalculadora2 } = require('./ecoCalculadora2.js');

const app = express();
const PUERTO = 3000;
app.use(cors());
app.use(express.json());

//Endpoint raíz
app.get('/', (req, res) => {
    res.json({
        nombre: 'EcoCalc API',
        version: '1.0.0',
        endpoints: [
            '/api/sumar?a=10&b=5',
            '/api/restar?a=10&b=5',
            '/api/multiplicar?a=10&b=5',
            '/api/dividir?a=10&b=5',
            '/api/porcentaje?a=200&b=15',
            '/api/potencia?a=2&b=3',
            '/api/saludar?nombre=Brayan',
        ]
    });
});

//Endpoint SUMAR
app.get('/api/sumar', (req, res) => {
    const a = Number(req.query.a);
    const b = Number(req.query.b);
    if (isNaN(a) || isNaN(b)) return res.status(400).json({ error: 'Parametros invalidos' });
    
    res.json({ operacion: 'suma', a, b, resultado: ecoCalculadora2.sumar(a,b) });
});

//Endpoint RESTAR
app.get('/api/restar', (req, res) => {
    const a = Number(req.query.a);
    const b = Number(req.query.b);
    if (isNaN(a) || isNaN(b)) return res.status(400).json({ error: 'Parametros invalidos' });
    
    res.json({ operacion: 'resta', a, b, resultado: ecoCalculadora2.restar(a,b) });
});

//Endpoint MULTIPLICAR
app.get('/api/multiplicar', (req, res) => {
    const a = Number(req.query.a);
    const b = Number(req.query.b);
    if (isNaN(a) || isNaN(b)) return res.status(400).json({ error: 'Parametros invalidos' });
    
    res.json({ operacion: 'multiplicacion', a, b, resultado: ecoCalculadora2.multiplicar(a,b) });
});

//Endpoint DIVIDIR
app.get('/api/dividir', (req, res) => {
    const a = Number(req.query.a);
    const b = Number(req.query.b);
    if (isNaN(a) || isNaN(b)) return res.status(400).json({ error: 'Parametros invalidos' });

    if (b === 0) return res.status(400).json({ error: 'No se puede dividir por cero' })
    
    res.json({ operacion: 'division', a, b, resultado: ecoCalculadora2.dividir(a,b) });
});

//Endpoint PORCENTAJE
app.get('/api/porcentaje', (req, res) => {
    const a = Number(req.query.a);
    const b = Number(req.query.b);
    if (isNaN(a) || isNaN(b)) return res.status(400).json({ error: 'Parametros invalidos' });
    
    res.json({ operacion: 'porcentaje', a, b, resultado: ecoCalculadora2.calcularPorcentaje(a, b) });
});

//Endpoint POTENCIA
app.get('/api/potencia', (req, res) => {
    const a = Number(req.query.a);
    const b = Number(req.query.b);
    if (isNaN(a) || isNaN(b)) return res.status(400).json({ error: 'Parametros invalidos' });

    res.json({ operacion: 'potencia', a, b, resultado: ecoCalculadora2.potenciar(a, b) });
});

//Endpoint SALUDAR 
app.get('/api/saludar', (req, res) => {
    const nombre = req.query.nombre || 'Visitante';

    res.json({ operacion: 'saludo', nombre, resultado: ecoCalculadora2.saludar(nombre)
    });
});

app.listen(PUERTO, () => {
    console.log(`Servido EcoCalc corriendo en http://localhost:${PUERTO}`);
});