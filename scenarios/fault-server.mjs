import { once } from "node:events";
import { createServer } from "node:http";

export async function keyServer(t) {
  const received = [];
  const baseUrl = await listen(t, (req, res) => {
    // Node's HTTP parser exposes each header byte as one Latin-1 character.
    received.push(Buffer.from(req.headers["idempotency-key"], "latin1"));
    req.resume();
    res.writeHead(200, { "Content-Type": "application/json" }).end('{"data":{}}');
  });
  return { baseUrl, received };
}

export async function listen(t, handler) {
  const server = createServer(handler);
  t.after(() => {
    server.closeAllConnections();
    return new Promise(resolve => server.close(resolve));
  });
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  return `http://127.0.0.1:${server.address().port}`;
}
