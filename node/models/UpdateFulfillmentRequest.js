import { d8426 as c0, d8424 as c3, d8425 as c4, d8423 as c6 } from '../descriptors/data/376.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8749 as c1, d8750 as c2 } from '../descriptors/data/394.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8316 as c5 } from '../descriptors/data/369.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9269 as c7, d9270 as c8, d9271 as c9, d9272 as c10, d9273 as c11, d9274 as c12, d9275 as c13, d9276 as c14, d9277 as c15, d9278 as c16 } from '../descriptors/data/424.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8008 as c17 } from '../descriptors/data/340.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8008 as d8008 } from '../descriptors/data/340.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8008;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddressRequest"]:c0(),["SharedCodec1817"]:c1(),["SharedCodec1818"]:c2(),["SharedCodec2"]:c3(),["SharedCodec3"]:c4(),["SharedCodec3196"]:c5(),["SharedCodec3199"]:c6(),["SharedCodec3215"]:c7(),["SharedCodec3216"]:c8(),["SharedCodec3217"]:c9(),["SharedCodec3218"]:c10(),["SharedCodec3219"]:c11(),["SharedCodec3220"]:c12(),["SharedCodec3221"]:c13(),["SharedCodec3222"]:c14(),["SharedCodec3223"]:c15(),["SharedCodec3224"]:c16(),["UpdateFulfillmentRequest"]:c17()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateFulfillmentRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
