import express from 'express';
import mongoose from 'mongoose';
import cookieParser from 'cookie-parser';
import swaggerJSDoc from 'swagger-jsdoc';
import swaggerUIExpress from 'swagger-ui-express';

import usersRouter from './routes/users.router.js';
import petsRouter from './routes/pets.router.js';
import adoptionsRouter from './routes/adoption.router.js';
import sessionsRouter from './routes/sessions.router.js';

const app = express();

const getMongoUrl = () => {
    if (process.env.NODE_ENV === 'test') {
        return process.env.MONGO_TEST_URL || 'mongodb://localhost:27017/clase39-adopme-test';
    }

    return process.env.MONGO_URL || 'mongodb://localhost:27017/clase39-adopme';
};

export const connectDB = async () => {
    if (mongoose.connection.readyState === 0) {
        await mongoose.connect(getMongoUrl());
    }
    return mongoose.connection;
};

const swaggerOptions = {
    definition: {
        openapi: '3.0.1',
        info: {
            title: 'AdoptMe API',
            description: 'API para la gestión de usuarios, mascotas y adopciones.',
            version: '1.0.0'
        },
        servers: [
            {
                url: 'http://localhost:8081',
                description: 'Servidor local'
            }
        ]
    },
    apis: ['./src/docs/**/*.yaml']
};

const specs = swaggerJSDoc(swaggerOptions);

app.use(express.json());
app.use(cookieParser());

app.get('/health', (req, res) => {
    res.status(200).send({ status: 'success', message: 'API running' });
});

app.use('/docs', swaggerUIExpress.serve, swaggerUIExpress.setup(specs));

app.use('/api/users', usersRouter);
app.use('/api/pets', petsRouter);
app.use('/api/adoptions', adoptionsRouter);
app.use('/api/sessions', sessionsRouter);

export default app;
