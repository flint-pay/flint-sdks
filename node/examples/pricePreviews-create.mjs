import { Client } from "@flintpay/node";
const baseUrl = process.env.FLINT_BASE_URL || undefined;
const client = new Client({
  baseUrl,
  allowInsecureHttp: !!baseUrl && ["localhost", "127.0.0.1"].includes(new URL(baseUrl).hostname) && new URL(baseUrl).protocol === "http:",
});
const result = await client.pricePreviews.create(
  {
    customer_id: "cus_01KF6WN36096Q14DR9GPQY77ZX",
    line_items: [
      {
        quantity: 12,
        variant_id: "var_01KF6WM5S9T0Y2B4PV3D1X8ZQC",
      },
    ],
  }
);
console.log(result);
