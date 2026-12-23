import { d8120 as c0 } from '../descriptors/data/343.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8120 as d8120 } from '../descriptors/data/343.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8120;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["SimulatePaymentMethodRequest"]:c0()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeSimulatePaymentMethodRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
