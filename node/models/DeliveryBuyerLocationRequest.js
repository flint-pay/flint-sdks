import { d9344 as c0, d9339 as c2, d9345 as c3, d9340 as c4, d9341 as c5, d9337 as c7 } from '../descriptors/data/424.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9335 as c1, d9336 as c6 } from '../descriptors/data/423.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9335 as d9335 } from '../descriptors/data/423.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9335;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["DeliveryAddressRequest"]:c0(),["DeliveryBuyerLocationRequest"]:c1(),["DeliveryCoordinateRequest"]:c2(),["SharedCodec843"]:c3(),["SharedCodec849"]:c4(),["SharedCodec850"]:c5(),["SharedCodec851"]:c6(),["SharedCodec852"]:c7()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeDeliveryBuyerLocationRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
