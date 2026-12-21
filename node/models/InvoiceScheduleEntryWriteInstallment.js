import { d10042 as c0, d10043 as c1 } from '../descriptors/data/463.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d1222 as c2 } from '../descriptors/data/62.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8552 as c3 } from '../descriptors/data/376.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d9039 as c4, d9040 as c5, d9041 as c6, d9042 as c7, d9043 as c8, d9044 as c9, d9045 as c10 } from '../descriptors/data/407.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d10062 as c11, d10063 as c12, d10064 as c13, d10065 as c14, d10066 as c15, d10069 as c16, d10070 as c17, d10072 as c18, d10074 as c19, d10075 as c20 } from '../descriptors/data/464.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d1222 as d1222 } from '../descriptors/data/62.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1222;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["InvoiceScheduleAmountSpecificationRequest"]:c0(),["InvoiceScheduleDueWrite"]:c1(),["InvoiceScheduleEntryWriteInstallment"]:c2(),["MoneyValue"]:c3(),["SharedCodec1826"]:c4(),["SharedCodec1827"]:c5(),["SharedCodec1828"]:c6(),["SharedCodec1829"]:c7(),["SharedCodec1830"]:c8(),["SharedCodec1831"]:c9(),["SharedCodec1832"]:c10(),["SharedCodec1847"]:c11(),["SharedCodec1848"]:c12(),["SharedCodec1849"]:c13(),["SharedCodec1850"]:c14(),["SharedCodec1851"]:c15(),["SharedCodec1858"]:c16(),["SharedCodec1859"]:c17(),["SharedCodec1861"]:c18(),["SharedCodec1863"]:c19(),["SharedCodec1864"]:c20()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeInvoiceScheduleEntryWriteInstallment(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
