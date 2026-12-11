import { d9977 as c0 } from '../descriptors/data/460.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d8505 as c1 } from '../descriptors/data/374.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d8975 as c2, d8976 as c3, d8977 as c4, d8978 as c5, d8979 as c6, d8980 as c7, d8981 as c8 } from '../descriptors/data/404.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d9977 as d9977 } from '../descriptors/data/460.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9977;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["InvoiceScheduleAmountSpecificationRequest"]:c0(),["MoneyValue"]:c1(),["SharedCodec1796"]:c2(),["SharedCodec1797"]:c3(),["SharedCodec1798"]:c4(),["SharedCodec1799"]:c5(),["SharedCodec1800"]:c6(),["SharedCodec1801"]:c7(),["SharedCodec1802"]:c8()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeInvoiceScheduleAmountSpecificationRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
