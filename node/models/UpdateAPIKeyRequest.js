import { d8246 as c0, d8235 as c3 } from '../descriptors/data/363.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8247 as c1, d8260 as c2, d8261 as c4, d8262 as c5 } from '../descriptors/data/364.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d7987 as c6 } from '../descriptors/data/338.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d7987 as d7987 } from '../descriptors/data/338.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d7987;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["SharedCodec3190"]:c0(),["SharedCodec3191"]:c1(),["SharedCodec343"]:c2(),["SharedCodec5"]:c3(),["SharedCodec594"]:c4(),["SharedCodec595"]:c5(),["UpdateAPIKeyRequest"]:c6()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateAPIKeyRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
