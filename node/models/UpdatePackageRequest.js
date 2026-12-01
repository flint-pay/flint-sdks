import { d8311 as c0 } from '../descriptors/data/369.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8418 as c1 } from '../descriptors/data/376.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10412 as c2, d10413 as c3, d10414 as c4, d10415 as c5 } from '../descriptors/data/488.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8027 as c6 } from '../descriptors/data/341.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8027 as d8027 } from '../descriptors/data/341.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8027;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["SharedCodec3194"]:c0(),["SharedCodec3197"]:c1(),["SharedCodec3264"]:c2(),["SharedCodec3265"]:c3(),["SharedCodec3266"]:c4(),["SharedCodec3267"]:c5(),["UpdatePackageRequest"]:c6()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdatePackageRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
