import { d664 as c0 } from '../descriptors/data/38.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9032 as c1 } from '../descriptors/data/409.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9036 as c2, d9037 as c3, d9045 as c4, d9046 as c5, d9047 as c6, d9048 as c7, d9049 as c8 } from '../descriptors/data/410.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d664 as d664 } from '../descriptors/data/38.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d664;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["DeliveryProfileConfigurationInputManual"]:c0(),["DeliveryProfileOriginPolicyRequest"]:c1(),["SharedCodec1043"]:c2(),["SharedCodec1044"]:c3(),["SharedCodec1060"]:c4(),["SharedCodec1061"]:c5(),["SharedCodec1063"]:c6(),["SharedCodec1064"]:c7(),["SharedCodec1065"]:c8()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeDeliveryProfileConfigurationInputManual(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
