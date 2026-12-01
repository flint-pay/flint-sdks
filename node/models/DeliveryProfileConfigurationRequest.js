import { d9029 as c0, d9032 as c1 } from '../descriptors/data/409.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9036 as c2, d9037 as c3, d9038 as c4, d9039 as c5, d9040 as c6, d9041 as c7, d9042 as c8, d9043 as c9, d9044 as c10, d9045 as c11, d9046 as c12, d9047 as c13, d9048 as c14, d9049 as c15 } from '../descriptors/data/410.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9029 as d9029 } from '../descriptors/data/409.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9029;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["DeliveryProfileConfigurationRequest"]:c0(),["DeliveryProfileOriginPolicyRequest"]:c1(),["SharedCodec1043"]:c2(),["SharedCodec1044"]:c3(),["SharedCodec1045"]:c4(),["SharedCodec1046"]:c5(),["SharedCodec1047"]:c6(),["SharedCodec1048"]:c7(),["SharedCodec1049"]:c8(),["SharedCodec1056"]:c9(),["SharedCodec1057"]:c10(),["SharedCodec1060"]:c11(),["SharedCodec1061"]:c12(),["SharedCodec1063"]:c13(),["SharedCodec1064"]:c14(),["SharedCodec1065"]:c15()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeDeliveryProfileConfigurationRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
