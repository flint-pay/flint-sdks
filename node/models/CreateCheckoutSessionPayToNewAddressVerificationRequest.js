import { d269 as c0 } from '../descriptors/data/13.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d269 as d269 } from '../descriptors/data/13.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d269;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateCheckoutSessionPayToNewAddressVerificationRequest"]:c0()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateCheckoutSessionPayToNewAddressVerificationRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
