
import { Router } from 'express';

import pacienteRoutes from './pacienteRoutes.js';
// ... aqui importaríamos routers de otros modelos

/*
Indexaremos todos los routers individuales en uno global y declararemos el url estático donde se ubicará cada uno.
*/
const router = Router(); 

router.use('/pacientes', pacienteRoutes);

export default router;
