import { d422 as c0 } from '../descriptors/data/25.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d422 as d422 } from '../descriptors/data/25.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d422;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateReturnReasonRequest"]:c0()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateReturnReasonRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
