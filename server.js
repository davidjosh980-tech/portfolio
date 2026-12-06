import express from 'express';
import session from 'express-session';
import flash from 'connect-flash';
import dotenv from 'dotenv';
import expressEjsLayouts from 'express-ejs-layouts';
import router from './routes/portfolioRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Static files
app.use(express.static('public'));
app.use("/uploads", express.static('uploads'));

// Session
app.use(
    session({
        secret: process.env.SESSION_SECRET || 'secret',
        resave: false,
        saveUninitialized: false
    })
);

app.use(flash());

// EJS configuration
app.set('view engine', 'ejs');
app.set('views', './views');

// EJS layouts
app.use(expressEjsLayouts);
app.set('layout', 'layouts/main');

// Routes
app.use('/', router);

app.listen(PORT, () => {
    console.log(`Server running on port http://localhost:${PORT}`);
});