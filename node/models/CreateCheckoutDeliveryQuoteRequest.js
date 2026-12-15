import { d9415 as c0, d9416 as c1, d9420 as c7, d9421 as c10, d9422 as c11, d9423 as c12, d9424 as c13, d9425 as c14, d9426 as c15, d9427 as c16 } from '../descriptors/data/428.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d262 as c2 } from '../descriptors/data/12.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9344 as c3, d9339 as c5, d9345 as c20, d9340 as c21, d9341 as c22, d9337 as c24 } from '../descriptors/data/424.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9335 as c4, d9336 as c23 } from '../descriptors/data/423.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d611 as c6 } from '../descriptors/data/35.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8530 as c8 } from '../descriptors/data/375.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9438 as c9, d9428 as c17, d9429 as c18, d9430 as c19 } from '../descriptors/data/429.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d262 as d262 } from '../descriptors/data/12.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d262;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CallerSuppliedDeliveryMethodResultRequest"]:c0(),["CallerSuppliedDeliveryOutcomeRequest"]:c1(),["CreateCheckoutDeliveryQuoteRequest"]:c2(),["DeliveryAddressRequest"]:c3(),["DeliveryBuyerLocationRequest"]:c4(),["DeliveryCoordinateRequest"]:c5(),["DeliveryInventoryAssignmentRequest"]:c6(),["DeliveryWindowRequest"]:c7(),["MoneyValue"]:c8(),["SharedCodec209"]:c9(),["SharedCodec210"]:c10(),["SharedCodec211"]:c11(),["SharedCodec212"]:c12(),["SharedCodec213"]:c13(),["SharedCodec214"]:c14(),["SharedCodec215"]:c15(),["SharedCodec216"]:c16(),["SharedCodec217"]:c17(),["SharedCodec218"]:c18(),["SharedCodec219"]:c19(),["SharedCodec843"]:c20(),["SharedCodec849"]:c21(),["SharedCodec850"]:c22(),["SharedCodec851"]:c23(),["SharedCodec852"]:c24()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateCheckoutDeliveryQuoteRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
