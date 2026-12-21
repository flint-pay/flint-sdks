import { d10042 as c0 } from '../descriptors/data/463.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8552 as c1 } from '../descriptors/data/376.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d9039 as c2, d9040 as c3, d9041 as c4, d9042 as c5, d9043 as c6, d9044 as c7, d9045 as c8 } from '../descriptors/data/407.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d10042 as d10042 } from '../descriptors/data/463.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10042;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["InvoiceScheduleAmountSpecificationRequest"]:c0(),["MoneyValue"]:c1(),["SharedCodec1826"]:c2(),["SharedCodec1827"]:c3(),["SharedCodec1828"]:c4(),["SharedCodec1829"]:c5(),["SharedCodec1830"]:c6(),["SharedCodec1831"]:c7(),["SharedCodec1832"]:c8()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeInvoiceScheduleAmountSpecificationRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
