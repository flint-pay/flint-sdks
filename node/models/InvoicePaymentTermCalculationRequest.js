import { d9992 as c0 } from '../descriptors/data/461.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8971 as c1, d8972 as c2, d8973 as c3, d8974 as c4, d8975 as c5, d8976 as c6, d8977 as c7 } from '../descriptors/data/403.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8978 as c8, d8979 as c9, d8980 as c10, d8981 as c11 } from '../descriptors/data/404.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9992 as d9992 } from '../descriptors/data/461.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9992;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["InvoicePaymentTermCalculationRequest"]:c0(),["SharedCodec1777"]:c1(),["SharedCodec1778"]:c2(),["SharedCodec1779"]:c3(),["SharedCodec1780"]:c4(),["SharedCodec1781"]:c5(),["SharedCodec1782"]:c6(),["SharedCodec1783"]:c7(),["SharedCodec1784"]:c8(),["SharedCodec1785"]:c9(),["SharedCodec1786"]:c10(),["SharedCodec1787"]:c11()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeInvoicePaymentTermCalculationRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
