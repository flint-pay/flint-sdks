import { d9139 as c0, d9141 as c1 } from '../descriptors/data/412.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d9139 as d9139 } from '../descriptors/data/412.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9139;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CustomerOnAccountRequest"]:c0(),["SharedCodec800"]:c1()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCustomerOnAccountRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
