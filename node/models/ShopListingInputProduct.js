import { d8070 as c0 } from '../descriptors/data/339.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d8070 as d8070 } from '../descriptors/data/339.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8070;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["ShopListingInputProduct"]:c0()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeShopListingInputProduct(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
