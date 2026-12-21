import { d9141 as c0, d9145 as c1, d9137 as c3, d9138 as c4, d9143 as c16 } from '../descriptors/data/412.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d9105 as c2 } from '../descriptors/data/410.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8811 as c5, d8812 as c7 } from '../descriptors/data/393.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d9106 as c6, d9107 as c13, d9108 as c14, d9109 as c15 } from '../descriptors/data/411.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8692 as c8, d8693 as c9, d8691 as c10 } from '../descriptors/data/386.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d9155 as c11, d9156 as c12 } from '../descriptors/data/413.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8359 as c17 } from '../descriptors/data/354.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8359 as d8359 } from '../descriptors/data/354.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8359;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CustomerOnAccountRequest"]:c0(),["DocumentTaxIDRequest"]:c1(),["MarketingConsentRequest"]:c2(),["SharedCodec1877"]:c3(),["SharedCodec1878"]:c4(),["SharedCodec2"]:c5(),["SharedCodec2038"]:c6(),["SharedCodec3"]:c7(),["SharedCodec3357"]:c8(),["SharedCodec3358"]:c9(),["SharedCodec3359"]:c10(),["SharedCodec3364"]:c11(),["SharedCodec3365"]:c12(),["SharedCodec3366"]:c13(),["SharedCodec3367"]:c14(),["SharedCodec3368"]:c15(),["SharedCodec800"]:c16(),["UpdateCustomerRequest"]:c17()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateCustomerRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
