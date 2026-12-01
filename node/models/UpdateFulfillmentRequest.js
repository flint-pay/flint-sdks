import { d8421 as c0, d8419 as c3, d8420 as c4, d8418 as c6 } from '../descriptors/data/376.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8742 as c1, d8743 as c2 } from '../descriptors/data/393.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8311 as c5 } from '../descriptors/data/369.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9259 as c7, d9260 as c8, d9261 as c9, d9262 as c10, d9263 as c11, d9264 as c12, d9265 as c13, d9266 as c14, d9267 as c15, d9268 as c16 } from '../descriptors/data/423.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8003 as c17 } from '../descriptors/data/340.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8003 as d8003 } from '../descriptors/data/340.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8003;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddressRequest"]:c0(),["SharedCodec1814"]:c1(),["SharedCodec1815"]:c2(),["SharedCodec2"]:c3(),["SharedCodec3"]:c4(),["SharedCodec3194"]:c5(),["SharedCodec3197"]:c6(),["SharedCodec3213"]:c7(),["SharedCodec3214"]:c8(),["SharedCodec3215"]:c9(),["SharedCodec3216"]:c10(),["SharedCodec3217"]:c11(),["SharedCodec3218"]:c12(),["SharedCodec3219"]:c13(),["SharedCodec3220"]:c14(),["SharedCodec3221"]:c15(),["SharedCodec3222"]:c16(),["UpdateFulfillmentRequest"]:c17()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateFulfillmentRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
