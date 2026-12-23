import { d8111 as c0 } from '../descriptors/data/343.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8111 as d8111 } from '../descriptors/data/343.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8111;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["ShopPaymentPatchRequest"]:c0()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeShopPaymentPatchRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
