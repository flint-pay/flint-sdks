import { d11806 as c0, d11807 as c1 } from '../descriptors/data/568.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11842 as c2 } from '../descriptors/data/570.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11842 as d11842 } from '../descriptors/data/570.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11842;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["SharedCodec3119"]:c0(),["SharedCodec3120"]:c1(),["ShopListingPatchRequest"]:c2()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeShopListingPatchRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
