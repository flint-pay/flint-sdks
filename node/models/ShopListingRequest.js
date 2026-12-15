import { d11795 as c0, d11796 as c1 } from '../descriptors/data/570.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11830 as c2 } from '../descriptors/data/571.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11830 as d11830 } from '../descriptors/data/571.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11830;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["SharedCodec3090"]:c0(),["SharedCodec3091"]:c1(),["ShopListingRequest"]:c2()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeShopListingRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
