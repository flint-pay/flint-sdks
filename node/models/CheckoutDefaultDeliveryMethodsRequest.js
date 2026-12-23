import { d11698 as c0 } from '../descriptors/data/562.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11774 as c1, d11775 as c2, d11776 as c3 } from '../descriptors/data/565.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11698 as d11698 } from '../descriptors/data/562.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11698;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CheckoutDefaultDeliveryMethodsRequest"]:c0(),["SharedCodec268"]:c1(),["SharedCodec269"]:c2(),["SharedCodec270"]:c3()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCheckoutDefaultDeliveryMethodsRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
