const express = require('express');
const fs = require('fs');
const app = express();

// Logging middleware
app.use((req, res, next) => {
  const Agent = req.headers['user-agent']; // Correct way to get user agent in Node.js
  const Time = new Date().toISOString();
  const Method = req.method;
  const Resource = req.originalUrl;
  const Version = `HTTP/1.1`;
  const Status = 200; // You can update this dynamically if needed

  const logEntry = `${Agent},${Time},${Method},${Resource},${Version},${Status}\n`;
  console.log(logEntry);

  // Append log to log.csv
  fs.appendFile('log.csv', logEntry, (err) => {
    if (err) {
      console.error('Failed to write log:', err);
    }
  });

  next(); // Pass control to the next middleware or route
});

// Route handler
app.get('/', (req, res) => {
  res.status(200).send('ok');
});

app.get('/logs', (req, res) => {
// write your code to return a json object containing the log data here
  fs.readFile('log.csv', 'utf8', (err, data) => {
    if (err) {
      console.error('Failed to read log file:', err);
      return res.status(500).json({ error: 'Failed to read log file' });
    }

    const lines = data.trim().split('\n');
    const logs = lines.map(line => {
      const [Agent, Time, Method, Resource, Version, Status] = line.split(',');

      return {
        Agent,
        Time,
        Method,
        Resource,
        Version,
        Status
      };
    });
    res.status(200).json(logs);
  });
});
module.exports = app;
