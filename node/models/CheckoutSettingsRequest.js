import { d11730 as c0, d11731 as c1, d11732 as c2 } from '../descriptors/data/567.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d236 as c3 } from '../descriptors/data/10.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11806 as c4, d11807 as c5, d11808 as c6 } from '../descriptors/data/570.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d236 as d236 } from '../descriptors/data/10.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d236;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CheckoutDefaultDeliveryMethodsRequest"]:c0(),["CheckoutRecoveryEmailSettingsRequest"]:c1(),["CheckoutSavedPaymentDetailsSettingsRequest"]:c2(),["CheckoutSettingsRequest"]:c3(),["SharedCodec269"]:c4(),["SharedCodec270"]:c5(),["SharedCodec271"]:c6()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCheckoutSettingsRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
