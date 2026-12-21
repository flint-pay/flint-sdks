import { d10029 as c0, d10030 as c17, d10031 as c18 } from '../descriptors/data/463.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8560 as c1 } from '../descriptors/data/377.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9004 as c2, d9005 as c3, d9006 as c4, d9007 as c5, d9008 as c6, d9009 as c7, d9010 as c8, d9011 as c9, d9012 as c10, d9013 as c11, d9014 as c12 } from '../descriptors/data/405.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9015 as c13, d9016 as c14, d9017 as c15, d9018 as c16 } from '../descriptors/data/406.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8376 as c19 } from '../descriptors/data/355.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8376 as d8376 } from '../descriptors/data/355.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8376;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["InvoicePaymentTermCalculationRequest"]:c0(),["MoneyValue"]:c1(),["SharedCodec145"]:c2(),["SharedCodec146"]:c3(),["SharedCodec147"]:c4(),["SharedCodec148"]:c5(),["SharedCodec1796"]:c6(),["SharedCodec1797"]:c7(),["SharedCodec1798"]:c8(),["SharedCodec1799"]:c9(),["SharedCodec1800"]:c10(),["SharedCodec1801"]:c11(),["SharedCodec1802"]:c12(),["SharedCodec1803"]:c13(),["SharedCodec1804"]:c14(),["SharedCodec1805"]:c15(),["SharedCodec1806"]:c16(),["SharedCodec3391"]:c17(),["SharedCodec3392"]:c18(),["UpdateInvoicePaymentTermRequest"]:c19()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateInvoicePaymentTermRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
