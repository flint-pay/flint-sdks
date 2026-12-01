import { d1818 as c0 } from '../descriptors/data/90.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d1818 as d1818 } from '../descriptors/data/90.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1818;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["ResetDemoSessionRequest"]:c0()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeResetDemoSessionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
