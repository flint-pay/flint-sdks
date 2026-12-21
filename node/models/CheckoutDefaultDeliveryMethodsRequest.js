import { d11730 as c0 } from '../descriptors/data/567.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11806 as c1, d11807 as c2, d11808 as c3 } from '../descriptors/data/570.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11730 as d11730 } from '../descriptors/data/567.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11730;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CheckoutDefaultDeliveryMethodsRequest"]:c0(),["SharedCodec269"]:c1(),["SharedCodec270"]:c2(),["SharedCodec271"]:c3()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCheckoutDefaultDeliveryMethodsRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
