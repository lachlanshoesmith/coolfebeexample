import express from 'express';

const app = express();

app.use(express.json());

app.get('/order', (req, res) => {
  const password = req.headers.password;
  if (password === undefined || password !== 'abc123') {
    res.status(401).send({
      error: 'Gatekeeping',
    });
  }
  res.status(200).send({
    order: ['Nash box', 'Fried Brother burger', 'tenders', 'Solo'],
  });
});

app.post('/order', (req, res) => {
  console.log(req.body);
  if (!req.body.order) {
    return res.status(400).body({
      error: 'tell me your order gang',
    });
  }
  console.log(req.body.order);
  return res.status(200);
});

app.listen(3000, () => {
  console.log('Listening out...');
});
