import { d1335 as c0 } from '../descriptors/data/66.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10214 as c1, d10215 as c2, d10216 as c3, d10217 as c4 } from '../descriptors/data/478.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d1335 as d1335 } from '../descriptors/data/66.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1335;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["OAuthTokenRequestAuthorizationCode"]:c0(),["SharedCodec1949"]:c1(),["SharedCodec1950"]:c2(),["SharedCodec1951"]:c3(),["SharedCodec1952"]:c4()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeOAuthTokenRequestAuthorizationCode(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
