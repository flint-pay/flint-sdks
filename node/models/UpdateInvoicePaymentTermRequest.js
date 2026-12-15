import { d9992 as c0, d9993 as c17, d9994 as c18 } from '../descriptors/data/461.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8530 as c1 } from '../descriptors/data/375.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8967 as c2, d8968 as c3, d8969 as c4, d8970 as c5, d8971 as c6, d8972 as c7, d8973 as c8, d8974 as c9, d8975 as c10, d8976 as c11, d8977 as c12 } from '../descriptors/data/403.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8978 as c13, d8979 as c14, d8980 as c15, d8981 as c16 } from '../descriptors/data/404.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8344 as c19 } from '../descriptors/data/354.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8344 as d8344 } from '../descriptors/data/354.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8344;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["InvoicePaymentTermCalculationRequest"]:c0(),["MoneyValue"]:c1(),["SharedCodec125"]:c2(),["SharedCodec126"]:c3(),["SharedCodec127"]:c4(),["SharedCodec128"]:c5(),["SharedCodec1777"]:c6(),["SharedCodec1778"]:c7(),["SharedCodec1779"]:c8(),["SharedCodec1780"]:c9(),["SharedCodec1781"]:c10(),["SharedCodec1782"]:c11(),["SharedCodec1783"]:c12(),["SharedCodec1784"]:c13(),["SharedCodec1785"]:c14(),["SharedCodec1786"]:c15(),["SharedCodec1787"]:c16(),["SharedCodec3358"]:c17(),["SharedCodec3359"]:c18(),["UpdateInvoicePaymentTermRequest"]:c19()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateInvoicePaymentTermRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
