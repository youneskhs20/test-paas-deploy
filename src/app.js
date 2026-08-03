const http = require('node:http');

function json(response, statusCode, body) {
  response.writeHead(statusCode, { 'content-type': 'application/json' });
  response.end(JSON.stringify(body));
}

function requestHandler(request, response) {
  if (request.method === 'GET' && request.url === '/') {
    json(response, 200, {
      application: 'arad-paas-test-deploy',
      status: 'running',
      runtime: process.version,
    });
    return;
  }

  if (request.method === 'GET' && request.url === '/health') {
    json(response, 200, { status: 'ok' });
    return;
  }

  json(response, 404, { error: 'not_found' });
}

function createServer() {
  return http.createServer(requestHandler);
}

module.exports = { createServer };
