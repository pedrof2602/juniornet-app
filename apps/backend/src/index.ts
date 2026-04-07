import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import dotenv from 'dotenv';
import 'express-async-errors';
import { Pool } from 'pg';

// Configuración de variables de entorno
dotenv.config({ path: '../../infrastructure/docker/.env' });

const app = express();
const port = process.env.PORT || 3001;

// Middleware de seguridad y utilidad
app.use(helmet()); // Protege el servidor con headers de seguridad
app.use(cors()); // Habilita CORS
app.use(morgan('dev')); // Logging de peticiones
app.use(express.json()); // Parseo de JSON

// Configuración de Pool de Base de Datos (Más eficiente para múltiples conexiones)
const pool = new Pool({
  user: process.env.DB_USER,
  host: 'localhost',
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: Number(process.env.DB_PORT),
});

// Rutas base
app.get('/api/health', async (req: Request, res: Response) => {
  // Verificamos conexión con la DB
  const result = await pool.query('SELECT current_database(), now();');
  res.json({ 
    status: 'OK', 
    service: 'Junior-net Backend',
    database: result.rows[0].current_database,
    time: result.rows[0].now
  });
});

// Middleware Global de Errores
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error(err.stack);
  res.status(500).json({
    status: 'error',
    message: err.message || 'Internal Server Error',
  });
});

app.listen(port, () => {
  console.log(`🚀 Server is running on http://localhost:${port}`);
});
