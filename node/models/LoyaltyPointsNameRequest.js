import { d10155 as c0 } from '../descriptors/data/469.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d10155 as d10155 } from '../descriptors/data/469.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10155;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["LoyaltyPointsNameRequest"]:c0()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeLoyaltyPointsNameRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
