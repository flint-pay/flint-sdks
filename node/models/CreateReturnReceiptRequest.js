import { d405 as c0 } from '../descriptors/data/24.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d11052 as c1, d11053 as c7, d11054 as c8, d11055 as c9, d11056 as c10, d11057 as c11, d11058 as c12 } from '../descriptors/data/529.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10958 as c2, d10961 as c4, d10962 as c5, d10963 as c6 } from '../descriptors/data/523.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d11068 as c3 } from '../descriptors/data/530.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9499 as c13 } from '../descriptors/data/437.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d405 as d405 } from '../descriptors/data/24.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d405;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateReturnReceiptRequest"]:c0(),["ReturnReceiptLineItemRequest"]:c1(),["ReturnSourceSystemRequest"]:c2(),["ReturnUnverifiedItem"]:c3(),["SharedCodec2793"]:c4(),["SharedCodec2794"]:c5(),["SharedCodec2795"]:c6(),["SharedCodec2871"]:c7(),["SharedCodec2872"]:c8(),["SharedCodec2873"]:c9(),["SharedCodec2878"]:c10(),["SharedCodec2879"]:c11(),["SharedCodec2880"]:c12(),["SharedCodec464"]:c13()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateReturnReceiptRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
