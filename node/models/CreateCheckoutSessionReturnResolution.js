import { d8541 as c0, d8538 as c2, d8539 as c3, d8540 as c4 } from '../descriptors/data/382.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d258 as c1 } from '../descriptors/data/12.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8375 as c5, d8376 as c6, d8377 as c7, d8380 as c8, d8381 as c9 } from '../descriptors/data/373.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8393 as c10, d8394 as c11 } from '../descriptors/data/374.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d258 as d258 } from '../descriptors/data/12.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d258;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CheckoutRedirectsRequest"]:c0(),["CreateCheckoutSessionReturnResolution"]:c1(),["SharedCodec354"]:c2(),["SharedCodec355"]:c3(),["SharedCodec356"]:c4(),["SharedCodec357"]:c5(),["SharedCodec358"]:c6(),["SharedCodec359"]:c7(),["SharedCodec362"]:c8(),["SharedCodec363"]:c9(),["SharedCodec374"]:c10(),["SharedCodec375"]:c11()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateCheckoutSessionReturnResolution(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
