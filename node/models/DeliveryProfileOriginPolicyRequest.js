import { d9032 as c0 } from '../descriptors/data/409.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9045 as c1, d9046 as c2, d9047 as c3, d9048 as c4, d9049 as c5 } from '../descriptors/data/410.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9032 as d9032 } from '../descriptors/data/409.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9032;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["DeliveryProfileOriginPolicyRequest"]:c0(),["SharedCodec1060"]:c1(),["SharedCodec1061"]:c2(),["SharedCodec1063"]:c3(),["SharedCodec1064"]:c4(),["SharedCodec1065"]:c5()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeDeliveryProfileOriginPolicyRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
