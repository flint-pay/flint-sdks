import { d10023 as c0 } from '../descriptors/data/462.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d9000 as c1, d9001 as c2, d9002 as c3, d9003 as c4, d9004 as c5, d9005 as c6, d9006 as c7 } from '../descriptors/data/404.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d9007 as c8, d9008 as c9, d9009 as c10, d9010 as c11 } from '../descriptors/data/405.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10023 as d10023 } from '../descriptors/data/462.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10023;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["InvoicePaymentTermCalculationRequest"]:c0(),["SharedCodec1800"]:c1(),["SharedCodec1801"]:c2(),["SharedCodec1802"]:c3(),["SharedCodec1803"]:c4(),["SharedCodec1804"]:c5(),["SharedCodec1805"]:c6(),["SharedCodec1806"]:c7(),["SharedCodec1807"]:c8(),["SharedCodec1808"]:c9(),["SharedCodec1809"]:c10(),["SharedCodec1810"]:c11()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeInvoicePaymentTermCalculationRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
