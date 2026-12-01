import { d279 as c0 } from '../descriptors/data/14.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9029 as c1, d9032 as c2 } from '../descriptors/data/409.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8315 as c3 } from '../descriptors/data/369.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9036 as c4, d9037 as c5, d9038 as c6, d9039 as c7, d9040 as c8, d9041 as c9, d9042 as c10, d9043 as c11, d9044 as c12, d9045 as c13, d9046 as c14, d9047 as c15, d9048 as c16, d9049 as c17 } from '../descriptors/data/410.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d279 as d279 } from '../descriptors/data/14.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d279;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateDeliveryProfileRequest"]:c0(),["DeliveryProfileConfigurationRequest"]:c1(),["DeliveryProfileOriginPolicyRequest"]:c2(),["MetadataRequest"]:c3(),["SharedCodec1043"]:c4(),["SharedCodec1044"]:c5(),["SharedCodec1045"]:c6(),["SharedCodec1046"]:c7(),["SharedCodec1047"]:c8(),["SharedCodec1048"]:c9(),["SharedCodec1049"]:c10(),["SharedCodec1056"]:c11(),["SharedCodec1057"]:c12(),["SharedCodec1060"]:c13(),["SharedCodec1061"]:c14(),["SharedCodec1063"]:c15(),["SharedCodec1064"]:c16(),["SharedCodec1065"]:c17()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateDeliveryProfileRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
