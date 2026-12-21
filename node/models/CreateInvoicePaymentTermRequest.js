import { d349 as c0 } from '../descriptors/data/18.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d10020 as c1 } from '../descriptors/data/461.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d10022 as c2 } from '../descriptors/data/462.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8552 as c3 } from '../descriptors/data/376.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8996 as c4, d8997 as c5, d8998 as c6, d8999 as c7, d9000 as c8, d9001 as c9, d9002 as c10, d9003 as c11, d9004 as c12, d9005 as c13, d9006 as c14 } from '../descriptors/data/404.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d9007 as c15, d9008 as c16, d9009 as c17, d9010 as c18 } from '../descriptors/data/405.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d349 as d349 } from '../descriptors/data/18.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d349;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateInvoicePaymentTermRequest"]:c0(),["InvoiceLateFeePolicyRequest"]:c1(),["InvoicePaymentTermCalculationRequest"]:c2(),["MoneyValue"]:c3(),["SharedCodec145"]:c4(),["SharedCodec146"]:c5(),["SharedCodec147"]:c6(),["SharedCodec148"]:c7(),["SharedCodec1795"]:c8(),["SharedCodec1796"]:c9(),["SharedCodec1797"]:c10(),["SharedCodec1798"]:c11(),["SharedCodec1799"]:c12(),["SharedCodec1800"]:c13(),["SharedCodec1801"]:c14(),["SharedCodec1802"]:c15(),["SharedCodec1803"]:c16(),["SharedCodec1804"]:c17(),["SharedCodec1805"]:c18()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateInvoicePaymentTermRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
