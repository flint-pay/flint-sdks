import { d8541 as c0, d8538 as c2, d8539 as c3, d8540 as c4 } from '../descriptors/data/382.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d334 as c1 } from '../descriptors/data/18.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9975 as c5, d9976 as c6, d9977 as c7, d9978 as c8, d9979 as c9 } from '../descriptors/data/464.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d334 as d334 } from '../descriptors/data/18.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d334;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CheckoutRedirectsRequest"]:c0(),["CreateMeCheckoutSessionRequest"]:c1(),["SharedCodec354"]:c2(),["SharedCodec355"]:c3(),["SharedCodec356"]:c4(),["SharedCodec477"]:c5(),["SharedCodec478"]:c6(),["SharedCodec479"]:c7(),["SharedCodec480"]:c8(),["SharedCodec481"]:c9()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateMeCheckoutSessionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
