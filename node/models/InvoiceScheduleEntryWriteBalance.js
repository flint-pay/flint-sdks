import { d10043 as c0, d10044 as c1 } from '../descriptors/data/463.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d1220 as c2 } from '../descriptors/data/62.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8552 as c3 } from '../descriptors/data/376.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d9039 as c4, d9040 as c5, d9041 as c6, d9042 as c7, d9043 as c8, d9044 as c9, d9045 as c10 } from '../descriptors/data/407.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10063 as c11, d10064 as c12, d10065 as c13, d10066 as c14, d10067 as c15, d10071 as c16, d10073 as c17, d10078 as c18 } from '../descriptors/data/464.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10079 as c19, d10080 as c20 } from '../descriptors/data/465.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d1220 as d1220 } from '../descriptors/data/62.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1220;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["InvoiceScheduleAmountSpecificationRequest"]:c0(),["InvoiceScheduleDueWrite"]:c1(),["InvoiceScheduleEntryWriteBalance"]:c2(),["MoneyValue"]:c3(),["SharedCodec1831"]:c4(),["SharedCodec1832"]:c5(),["SharedCodec1833"]:c6(),["SharedCodec1834"]:c7(),["SharedCodec1835"]:c8(),["SharedCodec1836"]:c9(),["SharedCodec1837"]:c10(),["SharedCodec1852"]:c11(),["SharedCodec1853"]:c12(),["SharedCodec1854"]:c13(),["SharedCodec1855"]:c14(),["SharedCodec1856"]:c15(),["SharedCodec1864"]:c16(),["SharedCodec1866"]:c17(),["SharedCodec1871"]:c18(),["SharedCodec1872"]:c19(),["SharedCodec1873"]:c20()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeInvoiceScheduleEntryWriteBalance(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
