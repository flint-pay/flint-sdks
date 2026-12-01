import { d11300 as c0, d11301 as c1 } from '../descriptors/data/542.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d11334 as c2 } from '../descriptors/data/544.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d11334 as d11334 } from '../descriptors/data/544.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11334;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["SharedCodec2955"]:c0(),["SharedCodec2956"]:c1(),["ShopListingPatchRequest"]:c2()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeShopListingPatchRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
