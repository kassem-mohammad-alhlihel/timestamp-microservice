import express from 'express';


const app = express();


app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  next();
});


app.get('/', (req, res) => {
  res.send('Timestamp Microservice');
});


function handleDate(req, res) {
  const input = req.params.date;
  let date;


  if (!input) {
    date = new Date();
  } else if (/^-?\d+$/.test(input)) {
    date = new Date(Number(input));
  } else {
    date = new Date(input);
  }


  if (isNaN(date.getTime())) {
    return res.json({ error: 'Invalid Date' });
  }


  res.json({ unix: date.getTime(), utc: date.toUTCString() });
}


app.get('/api', handleDate);
app.get('/api/:date', handleDate);


const PORT = process.env.PORT || 8000;
app.listen(PORT, () => {
  console.log('Server is listening on port ' + PORT);
});
