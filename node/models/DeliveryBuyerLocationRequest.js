import { d9358 as c0, d9353 as c2, d9359 as c3, d9354 as c4, d9355 as c5, d9351 as c7 } from '../descriptors/data/424.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9349 as c1, d9350 as c6 } from '../descriptors/data/423.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9349 as d9349 } from '../descriptors/data/423.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9349;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["DeliveryAddressRequest"]:c0(),["DeliveryBuyerLocationRequest"]:c1(),["DeliveryCoordinateRequest"]:c2(),["SharedCodec859"]:c3(),["SharedCodec865"]:c4(),["SharedCodec866"]:c5(),["SharedCodec867"]:c6(),["SharedCodec868"]:c7()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeDeliveryBuyerLocationRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
