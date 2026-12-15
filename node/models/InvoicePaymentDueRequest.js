import { d10010 as c0 } from '../descriptors/data/462.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8995 as c1, d8996 as c2, d8998 as c3, d9000 as c4 } from '../descriptors/data/405.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10025 as c5, d10026 as c6, d10027 as c7, d10028 as c8, d10029 as c9, d10030 as c10, d10031 as c11 } from '../descriptors/data/463.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10010 as d10010 } from '../descriptors/data/462.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10010;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["InvoicePaymentDueRequest"]:c0(),["SharedCodec1754"]:c1(),["SharedCodec1755"]:c2(),["SharedCodec1757"]:c3(),["SharedCodec1759"]:c4(),["SharedCodec1762"]:c5(),["SharedCodec1763"]:c6(),["SharedCodec1770"]:c7(),["SharedCodec1771"]:c8(),["SharedCodec1772"]:c9(),["SharedCodec1773"]:c10(),["SharedCodec1774"]:c11()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeInvoicePaymentDueRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
