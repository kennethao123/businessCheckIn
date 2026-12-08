const express = require('express');
const cors = require("cors");

const userRouter = require("./routes/userRouter.js");
const queueRouter = require("./routes/queueRouter.js");

const { createPrisma } = require('./lib/prisma.js')

const passport = require('passport');
const configurePassport = require('./config/passport.js')
const appointmentRouter = require("./routes/appointmentRouter");

function createApp(env) {
    const app = express();


    //if getting data from json
    app.use(express.json());
    app.use(cors());
    app.use(express.urlencoded({ extended: true }));

    const prisma = createPrisma(env);
    app.locals.prisma = prisma;
    configurePassport(prisma, env.JWT_SECRET_KEY);


    app.use((req, res, next) => {
        req.prisma = prisma;
        next();
    });

    // app.get('/api/health', (req, res) => {
    //     res.status(200).json({
    //         status: 'ok',
    //         message: 'Business Check-In API is running'
    //     });
    // });
    //
    // app.get('/api/db-health', async (req, res) => {
    //     try {
    //         await req.prisma.$queryRaw`SELECT 1`;
    //
    //         res.json({ status: 'Database connected' });
    //     } catch (error) {
    //         console.error('Database connection failed:', error);
    //
    //         res.status(500).json({
    //             status: 'Database connection failed',
    //             error: error.message
    //         });
    //     }
    // });
    app.use('/api/user', userRouter);
    app.use('/api/queue', queueRouter);
    app.use('/api/appointment', appointmentRouter);
    return app;
}



module.exports = createApp;