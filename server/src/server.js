require('dotenv').config();
const app = require('./app');
const { testConnection } = require('./config/db');

const PORT = Number(process.env.PORT) || 5000;

async function startServer() {
  try {
    await testConnection();
    console.log('MySQL database connection verified.');
  } catch (err) {
    console.warn(
      'Warning: Could not connect to MySQL at startup. Ensure MySQL is running and server/.env is configured.',
      err.message
    );
  }

  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
    console.log(`Health endpoint: http://localhost:${PORT}/api/v1/health`);
  });
}

startServer();
