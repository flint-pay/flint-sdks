import { d10029 as c0 } from '../descriptors/data/463.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9008 as c1, d9009 as c2, d9010 as c3, d9011 as c4, d9012 as c5, d9013 as c6, d9014 as c7 } from '../descriptors/data/405.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9015 as c8, d9016 as c9, d9017 as c10, d9018 as c11 } from '../descriptors/data/406.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10029 as d10029 } from '../descriptors/data/463.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10029;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["InvoicePaymentTermCalculationRequest"]:c0(),["SharedCodec1796"]:c1(),["SharedCodec1797"]:c2(),["SharedCodec1798"]:c3(),["SharedCodec1799"]:c4(),["SharedCodec1800"]:c5(),["SharedCodec1801"]:c6(),["SharedCodec1802"]:c7(),["SharedCodec1803"]:c8(),["SharedCodec1804"]:c9(),["SharedCodec1805"]:c10(),["SharedCodec1806"]:c11()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeInvoicePaymentTermCalculationRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
