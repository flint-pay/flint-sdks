import { d10022 as c0 } from '../descriptors/data/462.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d9000 as c1, d9001 as c2, d9002 as c3, d9003 as c4, d9004 as c5, d9005 as c6, d9006 as c7 } from '../descriptors/data/404.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d9007 as c8, d9008 as c9, d9009 as c10, d9010 as c11 } from '../descriptors/data/405.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d10022 as d10022 } from '../descriptors/data/462.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10022;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["InvoicePaymentTermCalculationRequest"]:c0(),["SharedCodec1795"]:c1(),["SharedCodec1796"]:c2(),["SharedCodec1797"]:c3(),["SharedCodec1798"]:c4(),["SharedCodec1799"]:c5(),["SharedCodec1800"]:c6(),["SharedCodec1801"]:c7(),["SharedCodec1802"]:c8(),["SharedCodec1803"]:c9(),["SharedCodec1804"]:c10(),["SharedCodec1805"]:c11()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeInvoicePaymentTermCalculationRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
