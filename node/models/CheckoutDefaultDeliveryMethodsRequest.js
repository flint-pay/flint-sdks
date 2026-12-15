import { d11685 as c0 } from '../descriptors/data/564.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11761 as c1, d11762 as c2, d11763 as c3 } from '../descriptors/data/567.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11685 as d11685 } from '../descriptors/data/564.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11685;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CheckoutDefaultDeliveryMethodsRequest"]:c0(),["SharedCodec251"]:c1(),["SharedCodec252"]:c2(),["SharedCodec253"]:c3()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCheckoutDefaultDeliveryMethodsRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
