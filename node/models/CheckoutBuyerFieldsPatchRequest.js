import { d11100 as c0 } from '../descriptors/data/526.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11173 as c1 } from '../descriptors/data/533.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11100 as d11100 } from '../descriptors/data/526.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11100;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CheckoutBuyerFieldsPatchRequest"]:c0(),["CheckoutMarketingOptInPatchRequest"]:c1()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCheckoutBuyerFieldsPatchRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
