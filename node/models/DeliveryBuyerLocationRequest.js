import { d9375 as c0, d9370 as c2, d9376 as c3, d9371 as c4, d9372 as c5, d9368 as c7 } from '../descriptors/data/425.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d9366 as c1, d9367 as c6 } from '../descriptors/data/424.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d9366 as d9366 } from '../descriptors/data/424.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9366;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["DeliveryAddressRequest"]:c0(),["DeliveryBuyerLocationRequest"]:c1(),["DeliveryCoordinateRequest"]:c2(),["SharedCodec861"]:c3(),["SharedCodec867"]:c4(),["SharedCodec868"]:c5(),["SharedCodec869"]:c6(),["SharedCodec870"]:c7()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeDeliveryBuyerLocationRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
