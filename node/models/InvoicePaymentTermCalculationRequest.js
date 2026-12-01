import { d9617 as c0 } from '../descriptors/data/442.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8609 as c1, d8610 as c2, d8611 as c3, d8612 as c4, d8613 as c5, d8614 as c6, d8615 as c7, d8616 as c8, d8617 as c9, d8618 as c10, d8619 as c11 } from '../descriptors/data/386.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9617 as d9617 } from '../descriptors/data/442.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9617;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["InvoicePaymentTermCalculationRequest"]:c0(),["SharedCodec1732"]:c1(),["SharedCodec1733"]:c2(),["SharedCodec1734"]:c3(),["SharedCodec1735"]:c4(),["SharedCodec1736"]:c5(),["SharedCodec1737"]:c6(),["SharedCodec1738"]:c7(),["SharedCodec1739"]:c8(),["SharedCodec1740"]:c9(),["SharedCodec1741"]:c10(),["SharedCodec1742"]:c11()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeInvoicePaymentTermCalculationRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
