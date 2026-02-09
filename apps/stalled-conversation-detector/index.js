const http = require('http');
const PORT = process.env.PORT || 3000;
const thresholdMs = 30 * 60 * 1000; // 30 minutes in milliseconds

function isStalled(lastCust, lastAgent, now) {
  if (!lastCust) return false;
  const custTime = new Date(lastCust).getTime();
  const agentTime = lastAgent ? new Date(lastAgent).getTime() : 0;
  return (agentTime < custTime) && (now.getTime() - custTime > thresholdMs);
}

const server = http.createServer((req, res) => {
  if (req.method === 'POST' && req.url === '/webhook') {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
      let payload;
      try {
        payload = JSON.parse(body);
      } catch (err) {
        res.statusCode = 400;
        return res.end('Invalid JSON');
      }

      const lastCust = payload.last_customer_message_ts;
      const lastAgent = payload.last_agent_message_ts;
      const now = new Date(payload.now_ts);
      const result = isStalled(lastCust, lastAgent, now) ? 'Stalled' : 'Not Stalled';
      console.log(`CHECK: last_customer=${lastCust}, last_agent=${lastAgent}, now=${payload.now_ts}, result=${result}`);
      res.end(result);
    });
  } else {
    res.statusCode = 404;
    res.end('Not Found');
  }
});

server.listen(PORT, () => {
  console.log(`Stalled Conversation Detector listening on port ${PORT}`);
  console.log('Demo mode: no credentials required');
});
