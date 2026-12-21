import { d8813 as c0, d8811 as c3, d8812 as c4, d8810 as c6 } from '../descriptors/data/393.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d9137 as c1, d9138 as c2 } from '../descriptors/data/412.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8691 as c5 } from '../descriptors/data/386.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d9664 as c7, d9665 as c8, d9666 as c9, d9667 as c10, d9668 as c11, d9669 as c12 } from '../descriptors/data/442.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d9670 as c13, d9671 as c14, d9672 as c15, d9673 as c16 } from '../descriptors/data/443.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8368 as c17 } from '../descriptors/data/355.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8368 as d8368 } from '../descriptors/data/355.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8368;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddressRequest"]:c0(),["SharedCodec1877"]:c1(),["SharedCodec1878"]:c2(),["SharedCodec2"]:c3(),["SharedCodec3"]:c4(),["SharedCodec3359"]:c5(),["SharedCodec3362"]:c6(),["SharedCodec3378"]:c7(),["SharedCodec3379"]:c8(),["SharedCodec3380"]:c9(),["SharedCodec3381"]:c10(),["SharedCodec3382"]:c11(),["SharedCodec3383"]:c12(),["SharedCodec3384"]:c13(),["SharedCodec3385"]:c14(),["SharedCodec3386"]:c15(),["SharedCodec3387"]:c16(),["UpdateFulfillmentRequest"]:c17()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateFulfillmentRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
