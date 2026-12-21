import { d349 as c0 } from '../descriptors/data/18.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10027 as c1 } from '../descriptors/data/462.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10029 as c2 } from '../descriptors/data/463.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8560 as c3 } from '../descriptors/data/377.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9004 as c4, d9005 as c5, d9006 as c6, d9007 as c7, d9008 as c8, d9009 as c9, d9010 as c10, d9011 as c11, d9012 as c12, d9013 as c13, d9014 as c14 } from '../descriptors/data/405.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9015 as c15, d9016 as c16, d9017 as c17, d9018 as c18 } from '../descriptors/data/406.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d349 as d349 } from '../descriptors/data/18.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d349;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateInvoicePaymentTermRequest"]:c0(),["InvoiceLateFeePolicyRequest"]:c1(),["InvoicePaymentTermCalculationRequest"]:c2(),["MoneyValue"]:c3(),["SharedCodec145"]:c4(),["SharedCodec146"]:c5(),["SharedCodec147"]:c6(),["SharedCodec148"]:c7(),["SharedCodec1796"]:c8(),["SharedCodec1797"]:c9(),["SharedCodec1798"]:c10(),["SharedCodec1799"]:c11(),["SharedCodec1800"]:c12(),["SharedCodec1801"]:c13(),["SharedCodec1802"]:c14(),["SharedCodec1803"]:c15(),["SharedCodec1804"]:c16(),["SharedCodec1805"]:c17(),["SharedCodec1806"]:c18()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateInvoicePaymentTermRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
