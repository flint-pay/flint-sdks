import { d9756 as c0 } from '../descriptors/data/449.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d9756 as d9756 } from '../descriptors/data/449.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9756;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["ImportOpeningStockRequest"]:c0()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeImportOpeningStockRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
