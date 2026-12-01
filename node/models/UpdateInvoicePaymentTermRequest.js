import { d9617 as c0, d9618 as c17, d9619 as c18 } from '../descriptors/data/442.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8180 as c1 } from '../descriptors/data/359.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8605 as c2, d8606 as c3, d8607 as c4, d8608 as c5, d8609 as c6, d8610 as c7, d8611 as c8, d8612 as c9, d8613 as c10, d8614 as c11, d8615 as c12, d8616 as c13, d8617 as c14, d8618 as c15, d8619 as c16 } from '../descriptors/data/386.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8011 as c19 } from '../descriptors/data/340.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8011 as d8011 } from '../descriptors/data/340.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8011;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["InvoicePaymentTermCalculationRequest"]:c0(),["MoneyValue"]:c1(),["SharedCodec122"]:c2(),["SharedCodec123"]:c3(),["SharedCodec124"]:c4(),["SharedCodec125"]:c5(),["SharedCodec1732"]:c6(),["SharedCodec1733"]:c7(),["SharedCodec1734"]:c8(),["SharedCodec1735"]:c9(),["SharedCodec1736"]:c10(),["SharedCodec1737"]:c11(),["SharedCodec1738"]:c12(),["SharedCodec1739"]:c13(),["SharedCodec1740"]:c14(),["SharedCodec1741"]:c15(),["SharedCodec1742"]:c16(),["SharedCodec3226"]:c17(),["SharedCodec3227"]:c18(),["UpdateInvoicePaymentTermRequest"]:c19()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateInvoicePaymentTermRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
