import mongoose from "mongoose";
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import Car from "./cardb.js";


import path from "path";

import { fileURLToPath } from "url";    

//instance
dotenv.config({path: "./.env"});
const app = express();

// // Setup for __dirname in ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// console.log(process.env.MONGO_URI);
mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
.then(() => console.log("✅ MongoDB connected"))
.catch(err => console.error(err));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname,"index.html"))
})

app.post('/buy-car', async(req, res) => {
    const { company, model } = req.body;

    //search db
    const car = await Car.findOne({ company, model });

    if (car) {
        res.send(
            `
            <h2> Car found!! </h2>
            <p> comapany: ${car.company}</p>
            <p> model: ${car.model}</p>
            <p> price: ${car.price}</p>
            <p> year: ${car.year}</p>
            <a href="/"> back </a>
         `
        )
    } else {
        res.send(`
                <h2> Car not avaliable</h2>
                <a href="/">Back</a>`
        );
            }
});

const PORT = process.env.PORT || 8000;
app.listen(PORT, () => console.log(`Server Started at PORT: ${PORT}`));
