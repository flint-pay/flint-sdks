import { d9446 as c0, d9447 as c1, d9451 as c7, d9452 as c10, d9453 as c11, d9454 as c12, d9455 as c13, d9456 as c14, d9457 as c15, d9458 as c16, d9459 as c17 } from '../descriptors/data/429.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d270 as c2 } from '../descriptors/data/12.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d9375 as c3, d9370 as c5, d9376 as c20, d9371 as c21, d9372 as c22, d9368 as c24 } from '../descriptors/data/425.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d9366 as c4, d9367 as c23 } from '../descriptors/data/424.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d619 as c6 } from '../descriptors/data/35.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8554 as c8 } from '../descriptors/data/376.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d9469 as c9, d9460 as c18, d9461 as c19 } from '../descriptors/data/430.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d270 as d270 } from '../descriptors/data/12.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d270;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CallerSuppliedDeliveryMethodResultRequest"]:c0(),["CallerSuppliedDeliveryOutcomeRequest"]:c1(),["CreateCheckoutDeliveryQuoteRequest"]:c2(),["DeliveryAddressRequest"]:c3(),["DeliveryBuyerLocationRequest"]:c4(),["DeliveryCoordinateRequest"]:c5(),["DeliveryInventoryAssignmentRequest"]:c6(),["DeliveryWindowRequest"]:c7(),["MoneyValue"]:c8(),["SharedCodec229"]:c9(),["SharedCodec230"]:c10(),["SharedCodec231"]:c11(),["SharedCodec232"]:c12(),["SharedCodec233"]:c13(),["SharedCodec234"]:c14(),["SharedCodec235"]:c15(),["SharedCodec236"]:c16(),["SharedCodec237"]:c17(),["SharedCodec238"]:c18(),["SharedCodec239"]:c19(),["SharedCodec861"]:c20(),["SharedCodec867"]:c21(),["SharedCodec868"]:c22(),["SharedCodec869"]:c23(),["SharedCodec870"]:c24()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateCheckoutDeliveryQuoteRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
