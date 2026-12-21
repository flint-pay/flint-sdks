import { d10043 as c0, d10044 as c1, d10045 as c2 } from '../descriptors/data/463.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8552 as c3 } from '../descriptors/data/376.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d9039 as c4, d9040 as c5, d9041 as c6, d9042 as c7, d9043 as c8, d9044 as c9, d9045 as c10 } from '../descriptors/data/407.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10063 as c11, d10064 as c12, d10065 as c13, d10066 as c14, d10067 as c15, d10068 as c16, d10069 as c17, d10070 as c18, d10071 as c19, d10072 as c20, d10073 as c21, d10074 as c22, d10075 as c23, d10076 as c24, d10077 as c25, d10078 as c26 } from '../descriptors/data/464.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10079 as c27, d10080 as c28 } from '../descriptors/data/465.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10045 as d10045 } from '../descriptors/data/463.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10045;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["InvoiceScheduleAmountSpecificationRequest"]:c0(),["InvoiceScheduleDueWrite"]:c1(),["InvoiceScheduleEntryWrite"]:c2(),["MoneyValue"]:c3(),["SharedCodec1831"]:c4(),["SharedCodec1832"]:c5(),["SharedCodec1833"]:c6(),["SharedCodec1834"]:c7(),["SharedCodec1835"]:c8(),["SharedCodec1836"]:c9(),["SharedCodec1837"]:c10(),["SharedCodec1852"]:c11(),["SharedCodec1853"]:c12(),["SharedCodec1854"]:c13(),["SharedCodec1855"]:c14(),["SharedCodec1856"]:c15(),["SharedCodec1861"]:c16(),["SharedCodec1862"]:c17(),["SharedCodec1863"]:c18(),["SharedCodec1864"]:c19(),["SharedCodec1865"]:c20(),["SharedCodec1866"]:c21(),["SharedCodec1867"]:c22(),["SharedCodec1868"]:c23(),["SharedCodec1869"]:c24(),["SharedCodec1870"]:c25(),["SharedCodec1871"]:c26(),["SharedCodec1872"]:c27(),["SharedCodec1873"]:c28()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeInvoiceScheduleEntryWrite(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
