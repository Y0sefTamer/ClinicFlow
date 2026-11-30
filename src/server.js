const express = require('express');
const dotenv = require('dotenv');
dotenv.config();
const userRoutes = require('./app/users/routes');
const app = express()
const errorHandler = require('./common/errors/errorHandler');
const correlationIdMiddleware = require('./common/correlation/correlationId');
const logger = require('./common/logger/logger');
const port = 3000
app.use(express.json())
app.use(correlationIdMiddleware);

app.use('/users', userRoutes);



app.use(errorHandler);
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})