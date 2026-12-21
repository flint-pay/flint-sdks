import { d202 as c0 } from '../descriptors/data/9.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d11801 as c1 } from '../descriptors/data/569.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d202 as d202 } from '../descriptors/data/9.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d202;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CheckoutDefaultDeliveryMethodsAllActiveRequest"]:c0(),["SharedCodec270"]:c1()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCheckoutDefaultDeliveryMethodsAllActiveRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
