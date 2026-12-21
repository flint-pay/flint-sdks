import { d10047 as c0 } from '../descriptors/data/464.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9032 as c1, d9033 as c2, d9035 as c3, d9037 as c4 } from '../descriptors/data/407.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10062 as c5, d10063 as c6, d10064 as c7, d10065 as c8, d10066 as c9, d10067 as c10, d10068 as c11 } from '../descriptors/data/465.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10047 as d10047 } from '../descriptors/data/464.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10047;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["InvoicePaymentDueRequest"]:c0(),["SharedCodec1773"]:c1(),["SharedCodec1774"]:c2(),["SharedCodec1776"]:c3(),["SharedCodec1778"]:c4(),["SharedCodec1781"]:c5(),["SharedCodec1782"]:c6(),["SharedCodec1789"]:c7(),["SharedCodec1790"]:c8(),["SharedCodec1791"]:c9(),["SharedCodec1792"]:c10(),["SharedCodec1793"]:c11()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeInvoicePaymentDueRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
