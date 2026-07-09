const path = require('path');
const express = require('express');
const compression = require('compression');
const expressLayouts = require('express-ejs-layouts');

const routes = require('./routes');
const imageRoutes = require('./routes/images');

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(expressLayouts);
app.set('layout', 'partials/layout');
app.set('layout extractScripts', true);
app.set('layout extractStyles', true);

app.use(compression());
app.use(express.static(path.join(__dirname, 'public'), {
  maxAge: process.env.NODE_ENV === 'production' ? '7d' : 0,
}));
app.use('/images', imageRoutes);

// Make current path available to all views (for active nav states)
app.use((req, res, next) => {
  res.locals.currentPath = req.path;
  res.locals.siteUrl = `${req.protocol}://${req.get('host')}`;
  next();
});

app.use('/', routes);

// 404
app.use((req, res) => {
  res.status(404).render('pages/404', {
    title: 'Page Not Found — Solstice Solar',
    description: 'The page you are looking for could not be found.',
    bodyClass: 'page-404',
  });
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Solstice Solar running at http://localhost:${PORT}`);
  });
}

module.exports = app;
