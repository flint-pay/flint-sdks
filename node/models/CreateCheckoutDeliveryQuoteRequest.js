import { d9452 as c0, d9453 as c1, d9457 as c7, d9458 as c10, d9459 as c11, d9460 as c12, d9461 as c13, d9462 as c14, d9463 as c15, d9464 as c16, d9465 as c17 } from '../descriptors/data/430.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d270 as c2 } from '../descriptors/data/12.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9381 as c3, d9376 as c5, d9382 as c20, d9377 as c21, d9378 as c22, d9374 as c24 } from '../descriptors/data/426.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9372 as c4, d9373 as c23 } from '../descriptors/data/425.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d619 as c6 } from '../descriptors/data/35.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8560 as c8 } from '../descriptors/data/377.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9475 as c9, d9466 as c18, d9467 as c19 } from '../descriptors/data/431.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d270 as d270 } from '../descriptors/data/12.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d270;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CallerSuppliedDeliveryMethodResultRequest"]:c0(),["CallerSuppliedDeliveryOutcomeRequest"]:c1(),["CreateCheckoutDeliveryQuoteRequest"]:c2(),["DeliveryAddressRequest"]:c3(),["DeliveryBuyerLocationRequest"]:c4(),["DeliveryCoordinateRequest"]:c5(),["DeliveryInventoryAssignmentRequest"]:c6(),["DeliveryWindowRequest"]:c7(),["MoneyValue"]:c8(),["SharedCodec229"]:c9(),["SharedCodec230"]:c10(),["SharedCodec231"]:c11(),["SharedCodec232"]:c12(),["SharedCodec233"]:c13(),["SharedCodec234"]:c14(),["SharedCodec235"]:c15(),["SharedCodec236"]:c16(),["SharedCodec237"]:c17(),["SharedCodec238"]:c18(),["SharedCodec239"]:c19(),["SharedCodec861"]:c20(),["SharedCodec867"]:c21(),["SharedCodec868"]:c22(),["SharedCodec869"]:c23(),["SharedCodec870"]:c24()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateCheckoutDeliveryQuoteRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
