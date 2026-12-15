import { d10004 as c0 } from '../descriptors/data/461.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10130 as c1 } from '../descriptors/data/467.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10011 as c2, d10016 as c6, d10017 as c7, d10018 as c8, d10019 as c9, d10020 as c10, d10021 as c11 } from '../descriptors/data/462.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8530 as c3 } from '../descriptors/data/375.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8992 as c4, d8993 as c5 } from '../descriptors/data/405.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10022 as c12 } from '../descriptors/data/463.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10004 as d10004 } from '../descriptors/data/461.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10004;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["InvoiceCollectionRequest"]:c0(),["InvoicePaymentOptionLimitRequest"]:c1(),["InvoicePaymentPolicyRequest"]:c2(),["MoneyValue"]:c3(),["SharedCodec1639"]:c4(),["SharedCodec1640"]:c5(),["SharedCodec1661"]:c6(),["SharedCodec1662"]:c7(),["SharedCodec1663"]:c8(),["SharedCodec1666"]:c9(),["SharedCodec1667"]:c10(),["SharedCodec1668"]:c11(),["SharedCodec1669"]:c12()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeInvoiceCollectionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
