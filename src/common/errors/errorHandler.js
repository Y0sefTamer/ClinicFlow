const logger = require('../logger/logger');


module.exports = (err, req, res, next) => {
    const operational = err.isOperational || false;

    logger.error(err.message, {
        statusCode: err.statusCode || 500,
        stack: err.stack,
        operational: operational,
        body: req.body,
        correlationId: req.correlationId
    })

    if (operational) {
       return res.status(err.statusCode).json({
            status: err.status,
            message: err.message,
        });
    } else {
       return res.status(500).json({
            status: 'error',
            message: 'Something went wrong!',
        });
    }
};