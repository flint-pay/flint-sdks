import { d11633 as c0, d11634 as c1, d11635 as c2 } from '../descriptors/data/561.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d228 as c3 } from '../descriptors/data/10.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d11709 as c4, d11710 as c5, d11711 as c6 } from '../descriptors/data/564.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d228 as d228 } from '../descriptors/data/10.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d228;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CheckoutDefaultDeliveryMethodsRequest"]:c0(),["CheckoutRecoveryEmailSettingsRequest"]:c1(),["CheckoutSavedPaymentDetailsSettingsRequest"]:c2(),["CheckoutSettingsRequest"]:c3(),["SharedCodec251"]:c4(),["SharedCodec252"]:c5(),["SharedCodec253"]:c6()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCheckoutSettingsRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
