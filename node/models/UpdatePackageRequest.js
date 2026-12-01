import { d8316 as c0 } from '../descriptors/data/369.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8423 as c1 } from '../descriptors/data/376.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10421 as c2, d10422 as c3, d10423 as c4, d10424 as c5 } from '../descriptors/data/489.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8032 as c6 } from '../descriptors/data/341.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8032 as d8032 } from '../descriptors/data/341.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8032;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["SharedCodec3196"]:c0(),["SharedCodec3199"]:c1(),["SharedCodec3266"]:c2(),["SharedCodec3267"]:c3(),["SharedCodec3268"]:c4(),["SharedCodec3269"]:c5(),["UpdatePackageRequest"]:c6()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdatePackageRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
