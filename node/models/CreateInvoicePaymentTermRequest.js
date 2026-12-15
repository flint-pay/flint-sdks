import { d341 as c0 } from '../descriptors/data/18.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9990 as c1 } from '../descriptors/data/460.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9992 as c2 } from '../descriptors/data/461.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8530 as c3 } from '../descriptors/data/375.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8967 as c4, d8968 as c5, d8969 as c6, d8970 as c7, d8971 as c8, d8972 as c9, d8973 as c10, d8974 as c11, d8975 as c12, d8976 as c13, d8977 as c14 } from '../descriptors/data/403.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8978 as c15, d8979 as c16, d8980 as c17, d8981 as c18 } from '../descriptors/data/404.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d341 as d341 } from '../descriptors/data/18.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d341;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateInvoicePaymentTermRequest"]:c0(),["InvoiceLateFeePolicyRequest"]:c1(),["InvoicePaymentTermCalculationRequest"]:c2(),["MoneyValue"]:c3(),["SharedCodec125"]:c4(),["SharedCodec126"]:c5(),["SharedCodec127"]:c6(),["SharedCodec128"]:c7(),["SharedCodec1777"]:c8(),["SharedCodec1778"]:c9(),["SharedCodec1779"]:c10(),["SharedCodec1780"]:c11(),["SharedCodec1781"]:c12(),["SharedCodec1782"]:c13(),["SharedCodec1783"]:c14(),["SharedCodec1784"]:c15(),["SharedCodec1785"]:c16(),["SharedCodec1786"]:c17(),["SharedCodec1787"]:c18()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateInvoicePaymentTermRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
