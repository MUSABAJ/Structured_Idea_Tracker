import express from 'express';
import cors from 'cors';
import {config} from './config/environments.js'
import { connectDB } from './config/mongoose.js';


connectDB();
const app = express()

app.use(cors);
app.use(express.json());


app.listen(config.port, () => {
    console.log(`Server running in [${config.env}]  mode on port: ${config.port}`);
})