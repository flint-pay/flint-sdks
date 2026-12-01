import { d9646 as c0 } from '../descriptors/data/444.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9665 as c1, d9666 as c2, d9667 as c3, d9668 as c4, d9669 as c5 } from '../descriptors/data/445.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9646 as d9646 } from '../descriptors/data/444.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9646;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["InvoiceScheduleDueWrite"]:c0(),["SharedCodec1787"]:c1(),["SharedCodec1788"]:c2(),["SharedCodec1789"]:c3(),["SharedCodec1790"]:c4(),["SharedCodec1791"]:c5()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeInvoiceScheduleDueWrite(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
