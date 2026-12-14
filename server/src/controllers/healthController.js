const { testConnection } = require('../config/db');

async function getHealth(req, res) {
  try {
    await testConnection();
    res.status(200).json({
      status: 'ok',
      database: 'connected',
      timestamp: new Date().toISOString(),
    });
  } catch (err) {
    console.error('[Health Check Failed]', err.message);
    res.status(503).json({
      status: 'degraded',
      database: 'disconnected',
      timestamp: new Date().toISOString(),
    });
  }
}

module.exports = {
  getHealth,
};
