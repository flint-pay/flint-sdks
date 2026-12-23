import { d11698 as c0, d11699 as c1, d11700 as c2 } from '../descriptors/data/562.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d234 as c3 } from '../descriptors/data/10.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11774 as c4, d11775 as c5, d11776 as c6 } from '../descriptors/data/565.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d234 as d234 } from '../descriptors/data/10.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d234;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CheckoutDefaultDeliveryMethodsRequest"]:c0(),["CheckoutRecoveryEmailSettingsRequest"]:c1(),["CheckoutSavedPaymentDetailsSettingsRequest"]:c2(),["CheckoutSettingsRequest"]:c3(),["SharedCodec268"]:c4(),["SharedCodec269"]:c5(),["SharedCodec270"]:c6()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCheckoutSettingsRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
