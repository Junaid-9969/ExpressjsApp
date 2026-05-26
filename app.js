const express = require('express');
const helmet = require('helmet');
const app = express();

const compression = require('compression');


const userRoutes = require('./routes/userRoutes');

const errorMiddleware = require('./middleware/errorMiddleware');

const session = require('express-session');

const cors = require('cors');

const dotenv = require('dotenv');

const apiLimiter = require('./middleware/rateLimitMiddleware');

const swaggerUi = require('swagger-ui-express');

const swaggerSpec = require('./swagger');

const morgan = require('morgan');
const loggerMiddleware = require('./middleware/loggerMiddleware');





dotenv.config();





app.use(express.json());
app.use(cors());
app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
        secure: false,
        maxAge: 1000 * 60 * 60
    }
}));


app.use(loggerMiddleware);

app.use('/api', apiLimiter, userRoutes);

app.get('/', (req, res) => {
    res.send('Main App Running');
});

app.use(errorMiddleware);


app.use(
    '/api-docs',
    swaggerUi.serve,
    swaggerUi.setup(swaggerSpec)
);

app.use(morgan('dev'));


app.use(helmet());
app.use(compression());


module.exports = app;