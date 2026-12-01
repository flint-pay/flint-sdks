import { d311 as c0 } from '../descriptors/data/16.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d311 as d311 } from '../descriptors/data/16.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d311;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateImportRequest"]:c0()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateImportRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
