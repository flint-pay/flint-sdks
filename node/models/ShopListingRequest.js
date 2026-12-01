import { d11302 as c0, d11303 as c1 } from '../descriptors/data/543.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d11335 as c2 } from '../descriptors/data/544.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d11335 as d11335 } from '../descriptors/data/544.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11335;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["SharedCodec2957"]:c0(),["SharedCodec2958"]:c1(),["ShopListingRequest"]:c2()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeShopListingRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
