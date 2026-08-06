import express from 'express';
import cors from 'cors';
import {config} from './config/environments.js'
import { connectDB } from './config/mongoose.js';
import testRoute from './routes/test.js';
import ideaRoutes from './routes/idea.js'
import authRoutes from './routes/auth.js'
import cookieParser from 'cookie-parser';
import './config/passport/index.js';
import passport from 'passport';


await connectDB();
const app = express()
app.use(cors());
app.use(express.json());
app.use(cookieParser()); 
app.use(passport.initialize());

app.use('/api/ideas', ideaRoutes)
app.use('/api/auth', authRoutes)
app.use('/api', testRoute);


app.listen(config.port, () => {
    console.log(`Server running in [${config.env}]  mode on port: ${config.port}`);
})