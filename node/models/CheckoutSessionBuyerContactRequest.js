import { d8726 as c0 } from '../descriptors/data/388.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8726 as d8726 } from '../descriptors/data/388.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8726;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CheckoutSessionBuyerContactRequest"]:c0()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCheckoutSessionBuyerContactRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
