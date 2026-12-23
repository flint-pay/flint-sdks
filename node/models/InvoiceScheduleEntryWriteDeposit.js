import { d10019 as c0, d10020 as c1 } from '../descriptors/data/461.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d1218 as c2 } from '../descriptors/data/62.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8537 as c3 } from '../descriptors/data/375.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9023 as c4, d9024 as c5, d9025 as c6, d9026 as c7, d9027 as c8, d9028 as c9, d9029 as c10 } from '../descriptors/data/406.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10039 as c11, d10040 as c12, d10041 as c13, d10042 as c14, d10043 as c15, d10045 as c16, d10046 as c17, d10047 as c18, d10048 as c19, d10049 as c20 } from '../descriptors/data/462.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d1218 as d1218 } from '../descriptors/data/62.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1218;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["InvoiceScheduleAmountSpecificationRequest"]:c0(),["InvoiceScheduleDueWrite"]:c1(),["InvoiceScheduleEntryWriteDeposit"]:c2(),["MoneyValue"]:c3(),["SharedCodec1825"]:c4(),["SharedCodec1826"]:c5(),["SharedCodec1827"]:c6(),["SharedCodec1828"]:c7(),["SharedCodec1829"]:c8(),["SharedCodec1830"]:c9(),["SharedCodec1831"]:c10(),["SharedCodec1846"]:c11(),["SharedCodec1847"]:c12(),["SharedCodec1848"]:c13(),["SharedCodec1849"]:c14(),["SharedCodec1850"]:c15(),["SharedCodec1856"]:c16(),["SharedCodec1857"]:c17(),["SharedCodec1858"]:c18(),["SharedCodec1859"]:c19(),["SharedCodec1860"]:c20()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeInvoiceScheduleEntryWriteDeposit(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
