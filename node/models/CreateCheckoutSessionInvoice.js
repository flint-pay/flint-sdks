import { d8535 as c0, d8532 as c2, d8533 as c3, d8534 as c4 } from '../descriptors/data/382.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d253 as c1 } from '../descriptors/data/11.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8370 as c5, d8371 as c6, d8372 as c7, d8373 as c8, d8374 as c9, d8375 as c10, d8376 as c11 } from '../descriptors/data/373.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d253 as d253 } from '../descriptors/data/11.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d253;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CheckoutRedirectsRequest"]:c0(),["CreateCheckoutSessionInvoice"]:c1(),["SharedCodec353"]:c2(),["SharedCodec354"]:c3(),["SharedCodec355"]:c4(),["SharedCodec356"]:c5(),["SharedCodec357"]:c6(),["SharedCodec358"]:c7(),["SharedCodec359"]:c8(),["SharedCodec360"]:c9(),["SharedCodec361"]:c10(),["SharedCodec362"]:c11()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateCheckoutSessionInvoice(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
