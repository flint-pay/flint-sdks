# @flintpay/js

Open Flint Checkout from your site and confirm payments on your server.

```sh
npm install @flintpay/js
```

- `@flintpay/js` opens checkout from a browser page.
- `@flintpay/js/react` adds the `useResumeCheckout` hook.
- `@flintpay/js/server` creates checkout and webhook handlers. Use Node.js 20.19 or later, or a runtime with Fetch and Web Crypto. Keep your Flint API key on the server.

With a checkout handler at `/api/checkout` and a button with ID `buy`, add this to your page code.

```js
import { openCheckout, resumeCheckout } from "@flintpay/js";

const endpoint = "/api/checkout";
const showResult = ({ outcome }) => console.log(outcome);
resumeCheckout({ endpoint })?.on("complete", showResult);

document.querySelector("#buy").addEventListener("click", () => {
  const checkout = openCheckout({ endpoint });
  checkout.on("complete", showResult);
});
```

The browser event can update your page. Confirm payment with a signed webhook or a server-side session read before fulfilling.

[Embedded checkout guide](https://developers.withflintpay.com/docs/guides/embedded-checkout)
