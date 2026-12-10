import { d194 as c0 } from '../descriptors/data/9.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d11710 as c1 } from '../descriptors/data/564.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d194 as d194 } from '../descriptors/data/9.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d194;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CheckoutDefaultDeliveryMethodsAllActiveRequest"]:c0(),["SharedCodec252"]:c1()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCheckoutDefaultDeliveryMethodsAllActiveRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
