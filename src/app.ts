import express, { type Request, type Response } from 'express';

interface Tarea {
  id: string;
  titulo: string;
  descripcion: string;
  completada: boolean;
}

// 1. Inicialización y configuración
export const app = express();
const PORT = 3000;

// 2. Middlewares
app.use(express.json());

// 3. Base de datos en memoria
const tareas: Tarea[] = [
  {
    id: '1',
    titulo: 'Aprender Express',
    descripcion: 'Configurar y probar una API REST con Express.',
    completada: false,
  },
  {
    id: '2',
    titulo: 'Configurar TypeScript',
    descripcion: 'Usar tipado estricto en rutas y controladores.',
    completada: true,
  },
];

// 4. Rutas / Endpoints

// GET /api/hora
app.get('/api/hora', (_req: Request, res: Response) => {
  res.json({
    hora: new Date().toISOString(),
  });
});

// GET /api/suma/:a/:b
app.get('/api/suma/:a/:b', (req: Request, res: Response) => {
  const a = Number(req.params.a);
  const b = Number(req.params.b);

  if (Number.isNaN(a) || Number.isNaN(b)) {
    res.status(400).json({
      mensaje: 'Los parámetros a y b deben ser números válidos.',
    });
    return;
  }

  res.json({
    a,
    b,
    suma: a + b,
  });
});

// GET /api/tareas
app.get('/api/tareas', (_req: Request, res: Response) => {
  res.json(tareas);
});

// POST /api/tareas
app.post('/api/tareas', (req: Request, res: Response) => {
  const { titulo, descripcion } = req.body as {
    titulo?: string;
    descripcion?: string;
  };

  if (!titulo || !descripcion) {
    res.status(400).json({
      mensaje: 'Los campos "titulo" y "descripcion" son obligatorios.',
    });
    return;
  }

  const nuevaTarea: Tarea = {
    id: crypto.randomUUID(),
    titulo,
    descripcion,
    completada: false,
  };

  tareas.push(nuevaTarea);

  res.status(201).json(nuevaTarea);
});

// DELETE /api/tareas/:id
app.delete('/api/tareas/:id', (req: Request, res: Response) => {
  const { id } = req.params;
  const indice = tareas.findIndex((tarea) => tarea.id === id);

  if (indice === -1) {
    res.status(404).json({
      mensaje: 'Tarea no encontrada.',
    });
    return;
  }

  tareas.splice(indice, 1);

  res.status(200).json({
    mensaje: 'Tarea eliminada correctamente.',
  });
});

export { PORT };
