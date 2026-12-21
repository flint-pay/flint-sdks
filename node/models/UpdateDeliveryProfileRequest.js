import { d9418 as c0, d9421 as c1 } from '../descriptors/data/427.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d9425 as c2, d9426 as c3, d9427 as c4, d9428 as c5, d9429 as c6, d9430 as c7, d9431 as c8, d9432 as c9, d9433 as c10, d9434 as c11, d9435 as c12, d9436 as c13, d9437 as c14, d9438 as c15 } from '../descriptors/data/428.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8691 as c16 } from '../descriptors/data/386.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8810 as c17 } from '../descriptors/data/393.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d9165 as c18 } from '../descriptors/data/413.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8363 as c19 } from '../descriptors/data/354.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8363 as d8363 } from '../descriptors/data/354.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8363;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["DeliveryProfileConfigurationRequest"]:c0(),["DeliveryProfileOriginPolicyRequest"]:c1(),["SharedCodec1097"]:c2(),["SharedCodec1098"]:c3(),["SharedCodec1099"]:c4(),["SharedCodec1100"]:c5(),["SharedCodec1101"]:c6(),["SharedCodec1102"]:c7(),["SharedCodec1103"]:c8(),["SharedCodec1110"]:c9(),["SharedCodec1111"]:c10(),["SharedCodec1114"]:c11(),["SharedCodec1115"]:c12(),["SharedCodec1117"]:c13(),["SharedCodec1118"]:c14(),["SharedCodec1119"]:c15(),["SharedCodec3359"]:c16(),["SharedCodec3362"]:c17(),["SharedCodec3370"]:c18(),["UpdateDeliveryProfileRequest"]:c19()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateDeliveryProfileRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
