import { d235 as c0 } from '../descriptors/data/10.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d10370 as c1, d10372 as c2, d10373 as c3, d10374 as c4, d10375 as c5, d10376 as c6, d10377 as c11, d10378 as c13, d10379 as c14, d10380 as c15 } from '../descriptors/data/486.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d10504 as c7, d10505 as c8, d10506 as c9, d10507 as c10, d10508 as c12 } from '../descriptors/data/494.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d235 as d235 } from '../descriptors/data/10.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d235;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["ConfirmPaymentIntentRequest"]:c0(),["PaymentSourceCredential"]:c1(),["ReaderPaymentSourceTip"]:c2(),["SharedCodec2350"]:c3(),["SharedCodec2351"]:c4(),["SharedCodec2352"]:c5(),["SharedCodec2353"]:c6(),["SharedCodec330"]:c7(),["SharedCodec331"]:c8(),["SharedCodec332"]:c9(),["SharedCodec333"]:c10(),["SharedCodec334"]:c11(),["SharedCodec335"]:c12(),["SharedCodec336"]:c13(),["SharedCodec337"]:c14(),["SharedCodec338"]:c15()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeConfirmPaymentIntentRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
