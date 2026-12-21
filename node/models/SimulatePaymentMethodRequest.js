import { d8137 as c0 } from '../descriptors/data/344.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8137 as d8137 } from '../descriptors/data/344.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8137;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["SimulatePaymentMethodRequest"]:c0()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeSimulatePaymentMethodRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
