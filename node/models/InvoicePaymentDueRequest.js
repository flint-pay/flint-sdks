import { d9634 as c0, d9649 as c5 } from '../descriptors/data/443.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8633 as c1, d8634 as c2, d8636 as c3, d8638 as c4 } from '../descriptors/data/387.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9650 as c6, d9651 as c7, d9652 as c8, d9653 as c9, d9654 as c10, d9655 as c11 } from '../descriptors/data/444.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9634 as d9634 } from '../descriptors/data/443.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9634;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["InvoicePaymentDueRequest"]:c0(),["SharedCodec1708"]:c1(),["SharedCodec1709"]:c2(),["SharedCodec1711"]:c3(),["SharedCodec1713"]:c4(),["SharedCodec1716"]:c5(),["SharedCodec1717"]:c6(),["SharedCodec1724"]:c7(),["SharedCodec1725"]:c8(),["SharedCodec1726"]:c9(),["SharedCodec1727"]:c10(),["SharedCodec1728"]:c11()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeInvoicePaymentDueRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
