import { d235 as c0 } from '../descriptors/data/10.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10380 as c1, d10382 as c2, d10383 as c3, d10384 as c4, d10385 as c5, d10386 as c6, d10387 as c11, d10388 as c13, d10389 as c14, d10390 as c15 } from '../descriptors/data/486.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10514 as c7, d10515 as c8, d10516 as c9, d10517 as c10, d10518 as c12 } from '../descriptors/data/494.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d235 as d235 } from '../descriptors/data/10.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d235;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["ConfirmPaymentIntentRequest"]:c0(),["PaymentSourceCredential"]:c1(),["ReaderPaymentSourceTip"]:c2(),["SharedCodec2350"]:c3(),["SharedCodec2351"]:c4(),["SharedCodec2352"]:c5(),["SharedCodec2353"]:c6(),["SharedCodec330"]:c7(),["SharedCodec331"]:c8(),["SharedCodec332"]:c9(),["SharedCodec333"]:c10(),["SharedCodec334"]:c11(),["SharedCodec335"]:c12(),["SharedCodec336"]:c13(),["SharedCodec337"]:c14(),["SharedCodec338"]:c15()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeConfirmPaymentIntentRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
