import { d9978 as c0 } from '../descriptors/data/460.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d9997 as c1, d9998 as c2, d9999 as c3, d10000 as c4, d10001 as c5 } from '../descriptors/data/461.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d9978 as d9978 } from '../descriptors/data/460.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9978;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["InvoiceScheduleDueWrite"]:c0(),["SharedCodec1817"]:c1(),["SharedCodec1818"]:c2(),["SharedCodec1819"]:c3(),["SharedCodec1820"]:c4(),["SharedCodec1821"]:c5()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeInvoiceScheduleDueWrite(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
