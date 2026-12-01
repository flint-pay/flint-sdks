import { d8753 as c0, d8757 as c1, d8749 as c3, d8750 as c4, d8755 as c16 } from '../descriptors/data/394.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8717 as c2, d8718 as c5, d8719 as c13, d8720 as c14 } from '../descriptors/data/392.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8424 as c6, d8425 as c7 } from '../descriptors/data/376.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8317 as c8, d8318 as c9, d8316 as c10 } from '../descriptors/data/369.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8766 as c11, d8767 as c12 } from '../descriptors/data/395.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8721 as c15 } from '../descriptors/data/393.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d7999 as c17 } from '../descriptors/data/339.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d7999 as d7999 } from '../descriptors/data/339.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d7999;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CustomerOnAccountRequest"]:c0(),["DocumentTaxIDRequest"]:c1(),["MarketingConsentRequest"]:c2(),["SharedCodec1817"]:c3(),["SharedCodec1818"]:c4(),["SharedCodec1883"]:c5(),["SharedCodec2"]:c6(),["SharedCodec3"]:c7(),["SharedCodec3194"]:c8(),["SharedCodec3195"]:c9(),["SharedCodec3196"]:c10(),["SharedCodec3201"]:c11(),["SharedCodec3202"]:c12(),["SharedCodec3203"]:c13(),["SharedCodec3204"]:c14(),["SharedCodec3205"]:c15(),["SharedCodec746"]:c16(),["UpdateCustomerRequest"]:c17()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateCustomerRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
