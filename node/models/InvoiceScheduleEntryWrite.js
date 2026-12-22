import { d10021 as c0, d10022 as c1, d10023 as c2 } from '../descriptors/data/462.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8537 as c3 } from '../descriptors/data/375.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9023 as c4, d9024 as c5, d9025 as c6, d9026 as c7, d9027 as c8, d9028 as c9, d9029 as c10 } from '../descriptors/data/406.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10041 as c11, d10042 as c12, d10043 as c13, d10044 as c14, d10045 as c15, d10046 as c16, d10047 as c17, d10048 as c18, d10049 as c19, d10050 as c20, d10051 as c21, d10052 as c22, d10053 as c23, d10054 as c24, d10055 as c25, d10056 as c26 } from '../descriptors/data/463.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10057 as c27, d10058 as c28 } from '../descriptors/data/464.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10023 as d10023 } from '../descriptors/data/462.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10023;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["InvoiceScheduleAmountSpecificationRequest"]:c0(),["InvoiceScheduleDueWrite"]:c1(),["InvoiceScheduleEntryWrite"]:c2(),["MoneyValue"]:c3(),["SharedCodec1823"]:c4(),["SharedCodec1824"]:c5(),["SharedCodec1825"]:c6(),["SharedCodec1826"]:c7(),["SharedCodec1827"]:c8(),["SharedCodec1828"]:c9(),["SharedCodec1829"]:c10(),["SharedCodec1844"]:c11(),["SharedCodec1845"]:c12(),["SharedCodec1846"]:c13(),["SharedCodec1847"]:c14(),["SharedCodec1848"]:c15(),["SharedCodec1853"]:c16(),["SharedCodec1854"]:c17(),["SharedCodec1855"]:c18(),["SharedCodec1856"]:c19(),["SharedCodec1857"]:c20(),["SharedCodec1858"]:c21(),["SharedCodec1859"]:c22(),["SharedCodec1860"]:c23(),["SharedCodec1861"]:c24(),["SharedCodec1862"]:c25(),["SharedCodec1863"]:c26(),["SharedCodec1864"]:c27(),["SharedCodec1865"]:c28()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeInvoiceScheduleEntryWrite(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
