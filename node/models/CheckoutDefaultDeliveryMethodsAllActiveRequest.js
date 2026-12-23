import { d200 as c0 } from '../descriptors/data/9.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11775 as c1 } from '../descriptors/data/565.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d200 as d200 } from '../descriptors/data/9.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d200;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CheckoutDefaultDeliveryMethodsAllActiveRequest"]:c0(),["SharedCodec269"]:c1()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCheckoutDefaultDeliveryMethodsAllActiveRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
