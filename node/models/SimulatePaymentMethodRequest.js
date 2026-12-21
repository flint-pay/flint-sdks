import { d8137 as c0 } from '../descriptors/data/344.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8137 as d8137 } from '../descriptors/data/344.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8137;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["SimulatePaymentMethodRequest"]:c0()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeSimulatePaymentMethodRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
