import { d8819 as c0, d8817 as c3, d8818 as c4, d8816 as c6 } from '../descriptors/data/394.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9143 as c1, d9144 as c2 } from '../descriptors/data/413.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8697 as c5 } from '../descriptors/data/387.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9670 as c7, d9671 as c8, d9672 as c9, d9673 as c10, d9674 as c11, d9675 as c12 } from '../descriptors/data/443.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9676 as c13, d9677 as c14, d9678 as c15, d9679 as c16 } from '../descriptors/data/444.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8368 as c17 } from '../descriptors/data/355.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8368 as d8368 } from '../descriptors/data/355.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8368;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddressRequest"]:c0(),["SharedCodec1878"]:c1(),["SharedCodec1879"]:c2(),["SharedCodec2"]:c3(),["SharedCodec3"]:c4(),["SharedCodec3359"]:c5(),["SharedCodec3362"]:c6(),["SharedCodec3378"]:c7(),["SharedCodec3379"]:c8(),["SharedCodec3380"]:c9(),["SharedCodec3381"]:c10(),["SharedCodec3382"]:c11(),["SharedCodec3383"]:c12(),["SharedCodec3384"]:c13(),["SharedCodec3385"]:c14(),["SharedCodec3386"]:c15(),["SharedCodec3387"]:c16(),["UpdateFulfillmentRequest"]:c17()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateFulfillmentRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
