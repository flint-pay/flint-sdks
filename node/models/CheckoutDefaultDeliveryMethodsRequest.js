import { d11633 as c0 } from '../descriptors/data/561.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d11709 as c1, d11710 as c2, d11711 as c3 } from '../descriptors/data/564.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d11633 as d11633 } from '../descriptors/data/561.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11633;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CheckoutDefaultDeliveryMethodsRequest"]:c0(),["SharedCodec251"]:c1(),["SharedCodec252"]:c2(),["SharedCodec253"]:c3()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCheckoutDefaultDeliveryMethodsRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
