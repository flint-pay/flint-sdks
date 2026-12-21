import { d303 as c0 } from '../descriptors/data/15.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d9418 as c1, d9421 as c2 } from '../descriptors/data/427.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8690 as c3 } from '../descriptors/data/386.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d9425 as c4, d9426 as c5, d9427 as c6, d9428 as c7, d9429 as c8, d9430 as c9, d9431 as c10, d9432 as c11, d9433 as c12, d9434 as c13, d9435 as c14, d9436 as c15, d9437 as c16, d9438 as c17 } from '../descriptors/data/428.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d303 as d303 } from '../descriptors/data/15.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d303;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateDeliveryProfileRequest"]:c0(),["DeliveryProfileConfigurationRequest"]:c1(),["DeliveryProfileOriginPolicyRequest"]:c2(),["MetadataRequest"]:c3(),["SharedCodec1097"]:c4(),["SharedCodec1098"]:c5(),["SharedCodec1099"]:c6(),["SharedCodec1100"]:c7(),["SharedCodec1101"]:c8(),["SharedCodec1102"]:c9(),["SharedCodec1103"]:c10(),["SharedCodec1110"]:c11(),["SharedCodec1111"]:c12(),["SharedCodec1114"]:c13(),["SharedCodec1115"]:c14(),["SharedCodec1117"]:c15(),["SharedCodec1118"]:c16(),["SharedCodec1119"]:c17()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateDeliveryProfileRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
