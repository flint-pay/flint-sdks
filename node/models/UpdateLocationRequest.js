import { d8421 as c0, d8419 as c1, d8420 as c2, d8418 as c4 } from '../descriptors/data/376.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8311 as c3 } from '../descriptors/data/369.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9796 as c5, d9797 as c6, d9798 as c7, d9799 as c8 } from '../descriptors/data/451.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8016 as c9 } from '../descriptors/data/341.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8016 as d8016 } from '../descriptors/data/341.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8016;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddressRequest"]:c0(),["SharedCodec2"]:c1(),["SharedCodec3"]:c2(),["SharedCodec3194"]:c3(),["SharedCodec3197"]:c4(),["SharedCodec3249"]:c5(),["SharedCodec3250"]:c6(),["SharedCodec3251"]:c7(),["SharedCodec3252"]:c8(),["UpdateLocationRequest"]:c9()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateLocationRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
