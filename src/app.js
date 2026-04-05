import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import authRouter from './routes/auth.routes.js';

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.get('/', (req, res) => {
    
    res.status(200).json({ message: 'Welcome to the Node.js Authentication API!' });
});

app.use('/api/auth', authRouter);

export default app;