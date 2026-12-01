const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const egRouter = require('./routes/egRouter');
const todoRouter = require('./routes/todoRouter');
const cors = require('cors');
const helmet = require('helmet');
const errorMiddleware = require('./middleware/errorMiddleware');
const userRouter = require('./routes/userRouter');

const app = express();
dotenv.config();

app.use(express.json());
app.use(cors());
app.use(helmet());

app.use(egRouter);
app.use('/todo',todoRouter);
app.use('/api',userRouter);

app.use(errorMiddleware);
connectDB();

app.listen(process.env.PORT,()=>{
    console.log(`Server running on Port http://localhost:${process.env.PORT}`)
})