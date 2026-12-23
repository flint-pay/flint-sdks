import { d11808 as c0, d11809 as c1 } from '../descriptors/data/568.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11843 as c2 } from '../descriptors/data/570.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11843 as d11843 } from '../descriptors/data/570.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11843;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["SharedCodec3121"]:c0(),["SharedCodec3122"]:c1(),["ShopListingRequest"]:c2()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeShopListingRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
