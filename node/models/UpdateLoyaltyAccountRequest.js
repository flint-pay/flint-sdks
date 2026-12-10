import { d8636 as c0 } from '../descriptors/data/383.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d8744 as c1 } from '../descriptors/data/391.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d8325 as c2 } from '../descriptors/data/352.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d8325 as d8325 } from '../descriptors/data/352.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8325;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["SharedCodec3308"]:c0(),["SharedCodec3311"]:c1(),["UpdateLoyaltyAccountRequest"]:c2()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateLoyaltyAccountRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
