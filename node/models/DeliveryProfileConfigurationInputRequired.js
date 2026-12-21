import { d697 as c0 } from '../descriptors/data/40.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d9421 as c1 } from '../descriptors/data/427.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d9425 as c2, d9426 as c3, d9429 as c4, d9430 as c5, d9431 as c6, d9434 as c7, d9435 as c8, d9436 as c9, d9437 as c10, d9438 as c11 } from '../descriptors/data/428.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d697 as d697 } from '../descriptors/data/40.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d697;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["DeliveryProfileConfigurationInputRequired"]:c0(),["DeliveryProfileOriginPolicyRequest"]:c1(),["SharedCodec1097"]:c2(),["SharedCodec1098"]:c3(),["SharedCodec1101"]:c4(),["SharedCodec1102"]:c5(),["SharedCodec1103"]:c6(),["SharedCodec1114"]:c7(),["SharedCodec1115"]:c8(),["SharedCodec1117"]:c9(),["SharedCodec1118"]:c10(),["SharedCodec1119"]:c11()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeDeliveryProfileConfigurationInputRequired(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
