import { d9309 as c0, d9304 as c2, d9310 as c3, d9305 as c4, d9306 as c5, d9301 as c6, d9302 as c7 } from '../descriptors/data/422.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d9300 as c1 } from '../descriptors/data/421.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d9300 as d9300 } from '../descriptors/data/421.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9300;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["DeliveryAddressRequest"]:c0(),["DeliveryBuyerLocationRequest"]:c1(),["DeliveryCoordinateRequest"]:c2(),["SharedCodec831"]:c3(),["SharedCodec837"]:c4(),["SharedCodec838"]:c5(),["SharedCodec839"]:c6(),["SharedCodec840"]:c7()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeDeliveryBuyerLocationRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
