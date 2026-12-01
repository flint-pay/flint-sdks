import { d9620 as c0 } from '../descriptors/data/442.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d9743 as c1 } from '../descriptors/data/448.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d9626 as c2, d9631 as c6, d9632 as c7, d9633 as c8, d9634 as c9, d9635 as c10, d9636 as c11, d9637 as c12 } from '../descriptors/data/443.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8171 as c3 } from '../descriptors/data/359.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8621 as c4, d8622 as c5 } from '../descriptors/data/387.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d9620 as d9620 } from '../descriptors/data/442.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9620;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["InvoiceCollectionRequest"]:c0(),["InvoicePaymentOptionLimitRequest"]:c1(),["InvoicePaymentPolicyRequest"]:c2(),["MoneyValue"]:c3(),["SharedCodec1595"]:c4(),["SharedCodec1596"]:c5(),["SharedCodec1617"]:c6(),["SharedCodec1618"]:c7(),["SharedCodec1619"]:c8(),["SharedCodec1622"]:c9(),["SharedCodec1623"]:c10(),["SharedCodec1624"]:c11(),["SharedCodec1625"]:c12()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeInvoiceCollectionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
