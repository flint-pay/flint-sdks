import { d8098 as c0 } from '../descriptors/data/342.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8098 as d8098 } from '../descriptors/data/342.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8098;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["ShopPaymentPatchRequest"]:c0()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeShopPaymentPatchRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
