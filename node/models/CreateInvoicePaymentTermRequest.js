import { d325 as c0 } from '../descriptors/data/17.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9615 as c1 } from '../descriptors/data/441.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9617 as c2 } from '../descriptors/data/442.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8180 as c3 } from '../descriptors/data/359.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8605 as c4, d8606 as c5, d8607 as c6, d8608 as c7, d8609 as c8, d8610 as c9, d8611 as c10, d8612 as c11, d8613 as c12, d8614 as c13, d8615 as c14, d8616 as c15, d8617 as c16, d8618 as c17, d8619 as c18 } from '../descriptors/data/386.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d325 as d325 } from '../descriptors/data/17.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d325;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateInvoicePaymentTermRequest"]:c0(),["InvoiceLateFeePolicyRequest"]:c1(),["InvoicePaymentTermCalculationRequest"]:c2(),["MoneyValue"]:c3(),["SharedCodec122"]:c4(),["SharedCodec123"]:c5(),["SharedCodec124"]:c6(),["SharedCodec125"]:c7(),["SharedCodec1732"]:c8(),["SharedCodec1733"]:c9(),["SharedCodec1734"]:c10(),["SharedCodec1735"]:c11(),["SharedCodec1736"]:c12(),["SharedCodec1737"]:c13(),["SharedCodec1738"]:c14(),["SharedCodec1739"]:c15(),["SharedCodec1740"]:c16(),["SharedCodec1741"]:c17(),["SharedCodec1742"]:c18()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateInvoicePaymentTermRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
