import { d9380 as c0, d9381 as c1, d9385 as c7, d9386 as c10, d9387 as c11, d9388 as c12, d9389 as c13, d9390 as c14 } from '../descriptors/data/426.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d262 as c2 } from '../descriptors/data/12.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d9309 as c3, d9304 as c5, d9310 as c20, d9305 as c21, d9306 as c22, d9301 as c23, d9302 as c24 } from '../descriptors/data/422.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d9300 as c4 } from '../descriptors/data/421.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d609 as c6 } from '../descriptors/data/35.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d8505 as c8 } from '../descriptors/data/374.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d9403 as c9, d9391 as c15, d9392 as c16, d9393 as c17, d9394 as c18, d9395 as c19 } from '../descriptors/data/427.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d262 as d262 } from '../descriptors/data/12.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d262;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CallerSuppliedDeliveryMethodResultRequest"]:c0(),["CallerSuppliedDeliveryOutcomeRequest"]:c1(),["CreateCheckoutDeliveryQuoteRequest"]:c2(),["DeliveryAddressRequest"]:c3(),["DeliveryBuyerLocationRequest"]:c4(),["DeliveryCoordinateRequest"]:c5(),["DeliveryInventoryAssignmentRequest"]:c6(),["DeliveryWindowRequest"]:c7(),["MoneyValue"]:c8(),["SharedCodec209"]:c9(),["SharedCodec210"]:c10(),["SharedCodec211"]:c11(),["SharedCodec212"]:c12(),["SharedCodec213"]:c13(),["SharedCodec214"]:c14(),["SharedCodec215"]:c15(),["SharedCodec216"]:c16(),["SharedCodec217"]:c17(),["SharedCodec218"]:c18(),["SharedCodec219"]:c19(),["SharedCodec831"]:c20(),["SharedCodec837"]:c21(),["SharedCodec838"]:c22(),["SharedCodec839"]:c23(),["SharedCodec840"]:c24()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateCheckoutDeliveryQuoteRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
