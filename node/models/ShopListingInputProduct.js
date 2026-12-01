import { d7763 as c0 } from '../descriptors/data/328.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d7763 as d7763 } from '../descriptors/data/328.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d7763;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["ShopListingInputProduct"]:c0()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeShopListingInputProduct(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
