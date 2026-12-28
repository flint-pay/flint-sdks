import cases from "../../scenarios/keys.json" with { type: "json" };

export const expectedHeaders = cases.filter(item => !item.error).map(item => item.header);

export async function checkKeyCases(flint) {
  for (const { name, key, utf16, error } of cases) {
    // An unpaired surrogate in a JSON string would prevent PHP from reading the file.
    const idempotencyKey = utf16 ? String.fromCharCode(...utf16) : key;
    const call = flint.refunds.create({ refund_type: "full", order_id: "ord_fixture" }, { idempotencyKey });
    if (error) {
      const failure = await call.then(() => undefined, reason => reason);
      if (failure?.code !== error || failure.outcome !== "not_applied" ||
          !failure.message.includes("printable ASCII") || !failure.message.includes("encodeURIComponent")) {
        throw new Error(`${name}: expected a local ${error} with key instructions`);
      }
    } else {
      const { response } = await call.withResponse();
      if (response.idempotencyKey !== idempotencyKey) throw new Error(`${name}: lost the original key`);
    }
  }
}
