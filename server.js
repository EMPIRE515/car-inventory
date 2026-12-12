import { timestamp } from 'drizzle-orm/gel-core';
import express from 'express'
import { error } from 'node:console';
import { db } from './db.js';
import { cars } from './schema.js';

const app = express();
const port = 3000;

const router = express.Router();

app.use(express.json());

app.use((req, res, next) => {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] ${req.method} ${req.url}`);
  next();
})

//Middle-wares

//Routers
  

  router.get('/', async (req, res) => {
    const allCars = await db.select().from(cars);

    res.json(allCars);
  });
  
  router.post( '/', async (req, res) => {
    const { make, model, year, price} = req.body;

    if ( !make  || !model || !year || !price) {
      return res.status(400).json({
        error: 'plase provide  make, model, year, price'
      });
    }

    const [newCar] = await db.insert(cars).values({ make, model, year, price}).returning();

    res.status(201).json(newCar);
      
  });

  router.put('/', async (req, res) => {
    const { make, model, year, price } = req.body;

    if (!make || !model || !year || !price) {
      return res.status(400).json({
        error: 'Please provide make, model, year, and price'
      });
    }

    const [updatedCar] = await db.update(cars).set({ make, model, year, price }).returning();

    res.json(updatedCar);
  });

//use router
app.use('/api/v1/cars', router);

app.listen(port, () => console.log(`Server running on port ${port}`));