import { d8847 as c0 } from '../descriptors/data/397.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8847 as d8847 } from '../descriptors/data/397.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8847;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CheckoutMarketingOptIn"]:c0()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCheckoutMarketingOptIn(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
