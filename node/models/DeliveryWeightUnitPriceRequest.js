import { d9272 as c0 } from '../descriptors/data/419.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8537 as c1 } from '../descriptors/data/375.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9272 as d9272 } from '../descriptors/data/419.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9272;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["DeliveryWeightUnitPriceRequest"]:c0(),["MoneyValue"]:c1()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeDeliveryWeightUnitPriceRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
