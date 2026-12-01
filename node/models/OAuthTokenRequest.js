import { d1334 as c0 } from '../descriptors/data/66.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10214 as c1, d10215 as c2, d10216 as c3, d10217 as c4, d10218 as c5, d10219 as c6, d10220 as c7, d10221 as c8 } from '../descriptors/data/478.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10222 as c9, d10223 as c10 } from '../descriptors/data/479.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d1334 as d1334 } from '../descriptors/data/66.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1334;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["OAuthTokenRequest"]:c0(),["SharedCodec1949"]:c1(),["SharedCodec1950"]:c2(),["SharedCodec1951"]:c3(),["SharedCodec1952"]:c4(),["SharedCodec1953"]:c5(),["SharedCodec1954"]:c6(),["SharedCodec1955"]:c7(),["SharedCodec1956"]:c8(),["SharedCodec1957"]:c9(),["SharedCodec1958"]:c10()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeOAuthTokenRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
