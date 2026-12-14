// The `browser` condition of `@flintpay/js/server` resolves here, so a page
// bundle that imports the server kit fails at once instead of shipping it.
// package.json lists this file under "sideEffects" so bundlers keep the throw;
// the stubs make a bundler that drops it anyway fail with the same message.
const MESSAGE =
  "@flintpay/js/server runs on your server, not in a browser. Import @flintpay/js in your page, and keep your Flint API key on your server.";

throw new Error(MESSAGE);

export function createFlint(): never {
  throw new Error(MESSAGE);
}
