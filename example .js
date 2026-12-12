import express from 'express'
import { error } from 'node:console';

const app = express();
const port = 3000;

const router = express.Router();


app.use(express.json()); // Parses incoming JSON payloads


let cars = [
    {id:1, make:'Toyota', model:'Camry', year:'2022', Price:'2000000'},
    {id:2, make:'Tesla', model:'Model 5', year:'2012', Price:'2500000'},
    {id:3, make:'Tta', model:'Camry98', year:'2022', Price:'6000000'}
];

router.get('/', (req, res) =>{
   // res.send('Hello from the cars API');
  // res.json(cars);
    
});

router.get( '/:id', (req, res) =>{
    const id = Number(req.params.id);
    const car = cars.find((car) => car.id === id);

    if(!car) {
      return  res.status(404) .send('Car not found');
    }

     res.json(cars);
})

router.post( '/', (req, res) =>{
    const {make, model, year, price} = req.body;

    if (!make || !model || !year || !price) {
       return res.status(400) .json({error: 'missing field'});
    }

    const newCar = {
        id: cars.length + 1,
        make,
        model,
        year: Number(year),
        price: Number(price) 
    }
    cars.push(newCar);
    res.status(201) .json(newCar);
});

router.put( '/:id', (req, res) =>{
    const id = Number(req.params.id)
    const index = cars.findIndex(c => c.id === id);

    if (index === -1) {
        res.status(404) .send({error: 'Car not found'});
    }

    if(make) cars[index].id = make;
    if(model) cars[index].id = model;
    if(year) cars[index].id = Number(year);
    if(price) cars[index].id = Number(price);

    res.json(cars[index]);
    
})

router.delete( '/:id', (req, res) =>{
    const id = Number(req.params.id)
    const index = cars.findIndex(c => c.id === id);

    if (index === -1) {
        res.status(404) .send({error: 'Car not found'});
    }

    const deleteCar = cars.pop(index);
    res.json({Message: 'the car was deleted'});
});


//use router
app.use('/api/v1/cars', router);

app.listen(port, () => console.log(`Server running on port ${port}`));