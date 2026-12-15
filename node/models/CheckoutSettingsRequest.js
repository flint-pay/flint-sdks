import { d11685 as c0, d11686 as c1, d11687 as c2 } from '../descriptors/data/564.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d228 as c3 } from '../descriptors/data/10.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11761 as c4, d11762 as c5, d11763 as c6 } from '../descriptors/data/567.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d228 as d228 } from '../descriptors/data/10.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d228;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CheckoutDefaultDeliveryMethodsRequest"]:c0(),["CheckoutRecoveryEmailSettingsRequest"]:c1(),["CheckoutSavedPaymentDetailsSettingsRequest"]:c2(),["CheckoutSettingsRequest"]:c3(),["SharedCodec251"]:c4(),["SharedCodec252"]:c5(),["SharedCodec253"]:c6()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCheckoutSettingsRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
