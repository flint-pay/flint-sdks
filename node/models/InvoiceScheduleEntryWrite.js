import { d10012 as c0, d10013 as c1, d10014 as c2 } from '../descriptors/data/462.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8530 as c3 } from '../descriptors/data/375.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9010 as c4, d9011 as c5, d9012 as c6, d9013 as c7, d9014 as c8, d9015 as c9, d9016 as c10 } from '../descriptors/data/406.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10032 as c11, d10033 as c12, d10034 as c13, d10035 as c14, d10036 as c15, d10037 as c16, d10038 as c17, d10039 as c18, d10040 as c19, d10041 as c20, d10042 as c21, d10043 as c22, d10044 as c23, d10045 as c24, d10046 as c25, d10047 as c26 } from '../descriptors/data/463.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10048 as c27, d10049 as c28 } from '../descriptors/data/464.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10014 as d10014 } from '../descriptors/data/462.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10014;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["InvoiceScheduleAmountSpecificationRequest"]:c0(),["InvoiceScheduleDueWrite"]:c1(),["InvoiceScheduleEntryWrite"]:c2(),["MoneyValue"]:c3(),["SharedCodec1808"]:c4(),["SharedCodec1809"]:c5(),["SharedCodec1810"]:c6(),["SharedCodec1811"]:c7(),["SharedCodec1812"]:c8(),["SharedCodec1813"]:c9(),["SharedCodec1814"]:c10(),["SharedCodec1829"]:c11(),["SharedCodec1830"]:c12(),["SharedCodec1831"]:c13(),["SharedCodec1832"]:c14(),["SharedCodec1833"]:c15(),["SharedCodec1838"]:c16(),["SharedCodec1839"]:c17(),["SharedCodec1840"]:c18(),["SharedCodec1841"]:c19(),["SharedCodec1842"]:c20(),["SharedCodec1843"]:c21(),["SharedCodec1844"]:c22(),["SharedCodec1845"]:c23(),["SharedCodec1846"]:c24(),["SharedCodec1847"]:c25(),["SharedCodec1848"]:c26(),["SharedCodec1849"]:c27(),["SharedCodec1850"]:c28()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeInvoiceScheduleEntryWrite(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
