import { d235 as c0 } from '../descriptors/data/10.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10389 as c1, d10391 as c2, d10392 as c3, d10393 as c4, d10394 as c5, d10395 as c6, d10396 as c11, d10397 as c13, d10398 as c14, d10399 as c15 } from '../descriptors/data/487.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10523 as c7, d10524 as c8, d10525 as c9, d10526 as c10, d10527 as c12 } from '../descriptors/data/495.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d235 as d235 } from '../descriptors/data/10.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d235;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["ConfirmPaymentIntentRequest"]:c0(),["PaymentSourceCredential"]:c1(),["ReaderPaymentSourceTip"]:c2(),["SharedCodec2352"]:c3(),["SharedCodec2353"]:c4(),["SharedCodec2354"]:c5(),["SharedCodec2355"]:c6(),["SharedCodec331"]:c7(),["SharedCodec332"]:c8(),["SharedCodec333"]:c9(),["SharedCodec334"]:c10(),["SharedCodec335"]:c11(),["SharedCodec336"]:c12(),["SharedCodec337"]:c13(),["SharedCodec338"]:c14(),["SharedCodec339"]:c15()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeConfirmPaymentIntentRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
