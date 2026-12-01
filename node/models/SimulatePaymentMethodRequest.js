import { d7775 as c0 } from '../descriptors/data/329.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d7775 as d7775 } from '../descriptors/data/329.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d7775;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["SimulatePaymentMethodRequest"]:c0()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeSimulatePaymentMethodRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
