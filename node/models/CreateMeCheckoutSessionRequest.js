import { d8897 as c0, d8895 as c2, d8896 as c3 } from '../descriptors/data/399.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d354 as c1 } from '../descriptors/data/19.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10449 as c4, d10450 as c5, d10451 as c6, d10452 as c7, d10453 as c8, d10454 as c9 } from '../descriptors/data/488.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d354 as d354 } from '../descriptors/data/19.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d354;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CheckoutRedirectsRequest"]:c0(),["CreateMeCheckoutSessionRequest"]:c1(),["SharedCodec386"]:c2(),["SharedCodec387"]:c3(),["SharedCodec508"]:c4(),["SharedCodec509"]:c5(),["SharedCodec510"]:c6(),["SharedCodec511"]:c7(),["SharedCodec512"]:c8(),["SharedCodec513"]:c9()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateMeCheckoutSessionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
