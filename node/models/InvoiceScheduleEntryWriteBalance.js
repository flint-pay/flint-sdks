import { d10049 as c0, d10050 as c1 } from '../descriptors/data/464.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d1220 as c2 } from '../descriptors/data/62.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8560 as c3 } from '../descriptors/data/377.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9047 as c4, d9048 as c5, d9049 as c6, d9050 as c7, d9051 as c8, d9052 as c9, d9053 as c10 } from '../descriptors/data/408.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10069 as c11, d10070 as c12, d10071 as c13, d10072 as c14, d10073 as c15, d10077 as c16, d10079 as c17, d10084 as c18 } from '../descriptors/data/465.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10085 as c19, d10086 as c20 } from '../descriptors/data/466.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d1220 as d1220 } from '../descriptors/data/62.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1220;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["InvoiceScheduleAmountSpecificationRequest"]:c0(),["InvoiceScheduleDueWrite"]:c1(),["InvoiceScheduleEntryWriteBalance"]:c2(),["MoneyValue"]:c3(),["SharedCodec1827"]:c4(),["SharedCodec1828"]:c5(),["SharedCodec1829"]:c6(),["SharedCodec1830"]:c7(),["SharedCodec1831"]:c8(),["SharedCodec1832"]:c9(),["SharedCodec1833"]:c10(),["SharedCodec1848"]:c11(),["SharedCodec1849"]:c12(),["SharedCodec1850"]:c13(),["SharedCodec1851"]:c14(),["SharedCodec1852"]:c15(),["SharedCodec1860"]:c16(),["SharedCodec1862"]:c17(),["SharedCodec1867"]:c18(),["SharedCodec1868"]:c19(),["SharedCodec1869"]:c20()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeInvoiceScheduleEntryWriteBalance(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
