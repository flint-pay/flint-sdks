import { d8758 as c0 } from '../descriptors/data/394.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9729 as c1, d9737 as c2, d9738 as c3, d9739 as c4, d9740 as c5, d9741 as c6, d9742 as c7, d9743 as c8 } from '../descriptors/data/448.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8583 as c9, d8584 as c10 } from '../descriptors/data/384.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8585 as c11, d8586 as c12 } from '../descriptors/data/385.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9729 as d9729 } from '../descriptors/data/448.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9729;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CustomerTaxExemptionCoverageRequest"]:c0(),["OrderTaxExemptionRequest"]:c1(),["SharedCodec2076"]:c2(),["SharedCodec2077"]:c3(),["SharedCodec2078"]:c4(),["SharedCodec2079"]:c5(),["SharedCodec2083"]:c6(),["SharedCodec2084"]:c7(),["SharedCodec2085"]:c8(),["SharedCodec750"]:c9(),["SharedCodec751"]:c10(),["SharedCodec752"]:c11(),["SharedCodec753"]:c12()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeOrderTaxExemptionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
