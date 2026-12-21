import { d10050 as c0 } from '../descriptors/data/464.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10069 as c1, d10070 as c2, d10071 as c3, d10072 as c4, d10073 as c5 } from '../descriptors/data/465.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10050 as d10050 } from '../descriptors/data/464.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10050;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["InvoiceScheduleDueWrite"]:c0(),["SharedCodec1848"]:c1(),["SharedCodec1849"]:c2(),["SharedCodec1850"]:c3(),["SharedCodec1851"]:c4(),["SharedCodec1852"]:c5()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeInvoiceScheduleDueWrite(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
