import { d10049 as c0, d10050 as c1, d10051 as c2 } from '../descriptors/data/464.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8560 as c3 } from '../descriptors/data/377.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9047 as c4, d9048 as c5, d9049 as c6, d9050 as c7, d9051 as c8, d9052 as c9, d9053 as c10 } from '../descriptors/data/408.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10069 as c11, d10070 as c12, d10071 as c13, d10072 as c14, d10073 as c15, d10074 as c16, d10075 as c17, d10076 as c18, d10077 as c19, d10078 as c20, d10079 as c21, d10080 as c22, d10081 as c23, d10082 as c24, d10083 as c25, d10084 as c26 } from '../descriptors/data/465.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10085 as c27, d10086 as c28 } from '../descriptors/data/466.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10051 as d10051 } from '../descriptors/data/464.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10051;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["InvoiceScheduleAmountSpecificationRequest"]:c0(),["InvoiceScheduleDueWrite"]:c1(),["InvoiceScheduleEntryWrite"]:c2(),["MoneyValue"]:c3(),["SharedCodec1827"]:c4(),["SharedCodec1828"]:c5(),["SharedCodec1829"]:c6(),["SharedCodec1830"]:c7(),["SharedCodec1831"]:c8(),["SharedCodec1832"]:c9(),["SharedCodec1833"]:c10(),["SharedCodec1848"]:c11(),["SharedCodec1849"]:c12(),["SharedCodec1850"]:c13(),["SharedCodec1851"]:c14(),["SharedCodec1852"]:c15(),["SharedCodec1857"]:c16(),["SharedCodec1858"]:c17(),["SharedCodec1859"]:c18(),["SharedCodec1860"]:c19(),["SharedCodec1861"]:c20(),["SharedCodec1862"]:c21(),["SharedCodec1863"]:c22(),["SharedCodec1864"]:c23(),["SharedCodec1865"]:c24(),["SharedCodec1866"]:c25(),["SharedCodec1867"]:c26(),["SharedCodec1868"]:c27(),["SharedCodec1869"]:c28()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeInvoiceScheduleEntryWrite(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
