import { d9625 as c0, d9640 as c5 } from '../descriptors/data/443.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8624 as c1, d8625 as c2, d8627 as c3, d8629 as c4 } from '../descriptors/data/387.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d9641 as c6, d9642 as c7, d9643 as c8, d9644 as c9, d9645 as c10, d9646 as c11 } from '../descriptors/data/444.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d9625 as d9625 } from '../descriptors/data/443.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9625;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["InvoicePaymentDueRequest"]:c0(),["SharedCodec1708"]:c1(),["SharedCodec1709"]:c2(),["SharedCodec1711"]:c3(),["SharedCodec1713"]:c4(),["SharedCodec1716"]:c5(),["SharedCodec1717"]:c6(),["SharedCodec1724"]:c7(),["SharedCodec1725"]:c8(),["SharedCodec1726"]:c9(),["SharedCodec1727"]:c10(),["SharedCodec1728"]:c11()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeInvoicePaymentDueRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
