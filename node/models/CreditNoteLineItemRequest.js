import { d8555 as c0 } from '../descriptors/data/383.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8557 as c1 } from '../descriptors/data/384.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8180 as c2 } from '../descriptors/data/359.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8665 as c3, d8666 as c4, d8667 as c5, d8668 as c6 } from '../descriptors/data/389.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8557 as d8557 } from '../descriptors/data/384.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8557;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreditNoteCorrectionRequestModel"]:c0(),["CreditNoteLineItemRequest"]:c1(),["MoneyValue"]:c2(),["SharedCodec669"]:c3(),["SharedCodec670"]:c4(),["SharedCodec671"]:c5(),["SharedCodec672"]:c6()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreditNoteLineItemRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
