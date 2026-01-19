const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const gamesRouter = require('./routes/games');
const transactionsRouter = require('./routes/transactions');
const webhooksRouter = require('./routes/webhooks');
const authRouter = require('./routes/auth');
const adminRouter = require('./routes/admin');
app.use('/api/games', gamesRouter);
app.use('/api/transactions', transactionsRouter);
app.use('/api/webhooks', webhooksRouter);
app.use('/api/auth', authRouter);
app.use('/api/admin', adminRouter);

app.get('/', (req, res) => {
  res.send('Top Up Game Online API');
});

app.listen(port, () => {
  console.log(`Server is running on port: ${port}`);
});
