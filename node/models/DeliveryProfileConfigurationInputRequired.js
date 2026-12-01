import { d667 as c0 } from '../descriptors/data/38.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9032 as c1 } from '../descriptors/data/409.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9036 as c2, d9037 as c3, d9040 as c4, d9041 as c5, d9042 as c6, d9045 as c7, d9046 as c8, d9047 as c9, d9048 as c10, d9049 as c11 } from '../descriptors/data/410.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d667 as d667 } from '../descriptors/data/38.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d667;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["DeliveryProfileConfigurationInputRequired"]:c0(),["DeliveryProfileOriginPolicyRequest"]:c1(),["SharedCodec1043"]:c2(),["SharedCodec1044"]:c3(),["SharedCodec1047"]:c4(),["SharedCodec1048"]:c5(),["SharedCodec1049"]:c6(),["SharedCodec1060"]:c7(),["SharedCodec1061"]:c8(),["SharedCodec1063"]:c9(),["SharedCodec1064"]:c10(),["SharedCodec1065"]:c11()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeDeliveryProfileConfigurationInputRequired(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
