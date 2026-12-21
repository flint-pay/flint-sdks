import { d10043 as c0 } from '../descriptors/data/463.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d10062 as c1, d10063 as c2, d10064 as c3, d10065 as c4, d10066 as c5 } from '../descriptors/data/464.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d10043 as d10043 } from '../descriptors/data/463.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10043;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["InvoiceScheduleDueWrite"]:c0(),["SharedCodec1847"]:c1(),["SharedCodec1848"]:c2(),["SharedCodec1849"]:c3(),["SharedCodec1850"]:c4(),["SharedCodec1851"]:c5()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeInvoiceScheduleDueWrite(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
