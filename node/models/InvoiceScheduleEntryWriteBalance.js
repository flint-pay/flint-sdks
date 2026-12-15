import { d10012 as c0, d10013 as c1 } from '../descriptors/data/462.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d1212 as c2 } from '../descriptors/data/62.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8530 as c3 } from '../descriptors/data/375.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9010 as c4, d9011 as c5, d9012 as c6, d9013 as c7, d9014 as c8, d9015 as c9, d9016 as c10 } from '../descriptors/data/406.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10032 as c11, d10033 as c12, d10034 as c13, d10035 as c14, d10036 as c15, d10040 as c16, d10042 as c17, d10047 as c18 } from '../descriptors/data/463.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10048 as c19, d10049 as c20 } from '../descriptors/data/464.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d1212 as d1212 } from '../descriptors/data/62.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1212;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["InvoiceScheduleAmountSpecificationRequest"]:c0(),["InvoiceScheduleDueWrite"]:c1(),["InvoiceScheduleEntryWriteBalance"]:c2(),["MoneyValue"]:c3(),["SharedCodec1808"]:c4(),["SharedCodec1809"]:c5(),["SharedCodec1810"]:c6(),["SharedCodec1811"]:c7(),["SharedCodec1812"]:c8(),["SharedCodec1813"]:c9(),["SharedCodec1814"]:c10(),["SharedCodec1829"]:c11(),["SharedCodec1830"]:c12(),["SharedCodec1831"]:c13(),["SharedCodec1832"]:c14(),["SharedCodec1833"]:c15(),["SharedCodec1841"]:c16(),["SharedCodec1843"]:c17(),["SharedCodec1848"]:c18(),["SharedCodec1849"]:c19(),["SharedCodec1850"]:c20()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeInvoiceScheduleEntryWriteBalance(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
