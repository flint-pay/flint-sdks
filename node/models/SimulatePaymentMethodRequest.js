import { d8107 as c0 } from '../descriptors/data/342.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8107 as d8107 } from '../descriptors/data/342.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8107;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["SimulatePaymentMethodRequest"]:c0()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeSimulatePaymentMethodRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
