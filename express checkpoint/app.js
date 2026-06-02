const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));

// Working-hours middleware: Monday–Friday, 09:00–17:00
function checkWorkingHours(req, res, next) {
  const now = new Date();
  const day = now.getDay();   // 0=Sun, 1=Mon, ..., 6=Sat
  const hour = now.getHours(); // 0–23

  const isWeekday = day >= 1 && day <= 5;
  const isWorkingHour = hour >= 9 && hour < 17;

  if (isWeekday && isWorkingHour) {
    return next();
  }

  res.status(403).render('closed', {
    day: now.toLocaleDateString('en-US', { weekday: 'long' }),
    time: now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
  });
}

app.use(checkWorkingHours);

app.get('/', (req, res) => {
  res.render('home', { title: 'Home' });
});

app.get('/services', (req, res) => {
  res.render('services', { title: 'Our Services' });
});

app.get('/contact', (req, res) => {
  res.render('contact', { title: 'Contact Us' });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
