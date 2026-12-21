import { d1208 as c0 } from '../descriptors/data/61.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8552 as c1 } from '../descriptors/data/376.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d9044 as c2, d9045 as c3 } from '../descriptors/data/407.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d1208 as d1208 } from '../descriptors/data/61.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1208;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["InvoiceScheduleAmountSpecificationRemainingBalanceRequest"]:c0(),["MoneyValue"]:c1(),["SharedCodec1831"]:c2(),["SharedCodec1832"]:c3()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeInvoiceScheduleAmountSpecificationRemainingBalanceRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
