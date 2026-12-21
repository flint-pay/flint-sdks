import { d10044 as c0 } from '../descriptors/data/463.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10063 as c1, d10064 as c2, d10065 as c3, d10066 as c4, d10067 as c5 } from '../descriptors/data/464.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10044 as d10044 } from '../descriptors/data/463.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10044;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["InvoiceScheduleDueWrite"]:c0(),["SharedCodec1852"]:c1(),["SharedCodec1853"]:c2(),["SharedCodec1854"]:c3(),["SharedCodec1855"]:c4(),["SharedCodec1856"]:c5()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeInvoiceScheduleDueWrite(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
