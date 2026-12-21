import { d10043 as c0, d10044 as c1 } from '../descriptors/data/463.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d1220 as c2 } from '../descriptors/data/62.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8554 as c3 } from '../descriptors/data/376.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d9041 as c4, d9042 as c5, d9043 as c6, d9044 as c7, d9045 as c8, d9046 as c9, d9047 as c10 } from '../descriptors/data/407.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d10063 as c11, d10064 as c12, d10065 as c13, d10066 as c14, d10067 as c15, d10071 as c16, d10073 as c17, d10078 as c18 } from '../descriptors/data/464.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d10079 as c19, d10080 as c20 } from '../descriptors/data/465.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d1220 as d1220 } from '../descriptors/data/62.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1220;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["InvoiceScheduleAmountSpecificationRequest"]:c0(),["InvoiceScheduleDueWrite"]:c1(),["InvoiceScheduleEntryWriteBalance"]:c2(),["MoneyValue"]:c3(),["SharedCodec1826"]:c4(),["SharedCodec1827"]:c5(),["SharedCodec1828"]:c6(),["SharedCodec1829"]:c7(),["SharedCodec1830"]:c8(),["SharedCodec1831"]:c9(),["SharedCodec1832"]:c10(),["SharedCodec1847"]:c11(),["SharedCodec1848"]:c12(),["SharedCodec1849"]:c13(),["SharedCodec1850"]:c14(),["SharedCodec1851"]:c15(),["SharedCodec1859"]:c16(),["SharedCodec1861"]:c17(),["SharedCodec1866"]:c18(),["SharedCodec1867"]:c19(),["SharedCodec1868"]:c20()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeInvoiceScheduleEntryWriteBalance(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
