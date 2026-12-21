import { d10023 as c0, d10024 as c17, d10025 as c18 } from '../descriptors/data/462.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8552 as c1 } from '../descriptors/data/376.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8996 as c2, d8997 as c3, d8998 as c4, d8999 as c5, d9000 as c6, d9001 as c7, d9002 as c8, d9003 as c9, d9004 as c10, d9005 as c11, d9006 as c12 } from '../descriptors/data/404.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d9007 as c13, d9008 as c14, d9009 as c15, d9010 as c16 } from '../descriptors/data/405.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8374 as c19 } from '../descriptors/data/355.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8374 as d8374 } from '../descriptors/data/355.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8374;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["InvoicePaymentTermCalculationRequest"]:c0(),["MoneyValue"]:c1(),["SharedCodec145"]:c2(),["SharedCodec146"]:c3(),["SharedCodec147"]:c4(),["SharedCodec148"]:c5(),["SharedCodec1800"]:c6(),["SharedCodec1801"]:c7(),["SharedCodec1802"]:c8(),["SharedCodec1803"]:c9(),["SharedCodec1804"]:c10(),["SharedCodec1805"]:c11(),["SharedCodec1806"]:c12(),["SharedCodec1807"]:c13(),["SharedCodec1808"]:c14(),["SharedCodec1809"]:c15(),["SharedCodec1810"]:c16(),["SharedCodec3395"]:c17(),["SharedCodec3396"]:c18(),["UpdateInvoicePaymentTermRequest"]:c19()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateInvoicePaymentTermRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
