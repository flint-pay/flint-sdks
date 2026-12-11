import { d9975 as c0 } from '../descriptors/data/460.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d8960 as c1, d8961 as c2, d8963 as c3, d8965 as c4 } from '../descriptors/data/403.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d9990 as c5, d9991 as c6, d9992 as c7, d9993 as c8, d9994 as c9, d9995 as c10, d9996 as c11 } from '../descriptors/data/461.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d9975 as d9975 } from '../descriptors/data/460.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9975;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["InvoicePaymentDueRequest"]:c0(),["SharedCodec1741"]:c1(),["SharedCodec1742"]:c2(),["SharedCodec1744"]:c3(),["SharedCodec1746"]:c4(),["SharedCodec1749"]:c5(),["SharedCodec1750"]:c6(),["SharedCodec1757"]:c7(),["SharedCodec1758"]:c8(),["SharedCodec1759"]:c9(),["SharedCodec1760"]:c10(),["SharedCodec1761"]:c11()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeInvoicePaymentDueRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
