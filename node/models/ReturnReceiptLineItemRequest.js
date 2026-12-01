import { d11052 as c0, d11053 as c2, d11054 as c3, d11055 as c4, d11056 as c5, d11057 as c6, d11058 as c7 } from '../descriptors/data/529.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d11068 as c1 } from '../descriptors/data/530.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d11052 as d11052 } from '../descriptors/data/529.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11052;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["ReturnReceiptLineItemRequest"]:c0(),["ReturnUnverifiedItem"]:c1(),["SharedCodec2871"]:c2(),["SharedCodec2872"]:c3(),["SharedCodec2873"]:c4(),["SharedCodec2878"]:c5(),["SharedCodec2879"]:c6(),["SharedCodec2880"]:c7()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeReturnReceiptLineItemRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
