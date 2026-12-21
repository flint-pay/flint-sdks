import { d9147 as c0, d9151 as c1, d9143 as c3, d9144 as c4, d9149 as c16 } from '../descriptors/data/413.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9111 as c2 } from '../descriptors/data/411.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8817 as c5, d8818 as c7 } from '../descriptors/data/394.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9112 as c6, d9113 as c13, d9114 as c14, d9115 as c15 } from '../descriptors/data/412.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8698 as c8, d8699 as c9, d8697 as c10 } from '../descriptors/data/387.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9161 as c11, d9162 as c12 } from '../descriptors/data/414.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8359 as c17 } from '../descriptors/data/354.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8359 as d8359 } from '../descriptors/data/354.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8359;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CustomerOnAccountRequest"]:c0(),["DocumentTaxIDRequest"]:c1(),["MarketingConsentRequest"]:c2(),["SharedCodec1878"]:c3(),["SharedCodec1879"]:c4(),["SharedCodec2"]:c5(),["SharedCodec2039"]:c6(),["SharedCodec3"]:c7(),["SharedCodec3357"]:c8(),["SharedCodec3358"]:c9(),["SharedCodec3359"]:c10(),["SharedCodec3364"]:c11(),["SharedCodec3365"]:c12(),["SharedCodec3366"]:c13(),["SharedCodec3367"]:c14(),["SharedCodec3368"]:c15(),["SharedCodec800"]:c16(),["UpdateCustomerRequest"]:c17()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateCustomerRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
