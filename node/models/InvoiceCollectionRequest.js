import { d10041 as c0 } from '../descriptors/data/463.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10167 as c1 } from '../descriptors/data/469.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10048 as c2, d10053 as c6, d10054 as c7, d10055 as c8, d10056 as c9, d10057 as c10, d10058 as c11 } from '../descriptors/data/464.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8560 as c3 } from '../descriptors/data/377.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9029 as c4, d9030 as c5 } from '../descriptors/data/407.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10059 as c12 } from '../descriptors/data/465.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10041 as d10041 } from '../descriptors/data/463.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10041;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["InvoiceCollectionRequest"]:c0(),["InvoicePaymentOptionLimitRequest"]:c1(),["InvoicePaymentPolicyRequest"]:c2(),["MoneyValue"]:c3(),["SharedCodec1658"]:c4(),["SharedCodec1659"]:c5(),["SharedCodec1680"]:c6(),["SharedCodec1681"]:c7(),["SharedCodec1682"]:c8(),["SharedCodec1685"]:c9(),["SharedCodec1686"]:c10(),["SharedCodec1687"]:c11(),["SharedCodec1688"]:c12()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeInvoiceCollectionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
