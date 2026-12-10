import { d9209 as c0, d9210 as c1, d9211 as c2, d9212 as c3, d9213 as c4 } from '../descriptors/data/417.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d9255 as c5, d9256 as c6, d9257 as c7, d9258 as c8, d9259 as c9, d9260 as c10, d9261 as c11, d9262 as c12, d9263 as c13 } from '../descriptors/data/419.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d9213 as d9213 } from '../descriptors/data/417.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9213;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["DeliveryMethodOriginSelectorInputAllocatedOriginGroupDeliveryLocationSet"]:c0(),["DeliveryMethodOriginSelectorInputAllocatedOriginGroupLocations"]:c1(),["DeliveryMethodOriginSelectorInputPickupLocationCollectionDeliveryLocationSet"]:c2(),["DeliveryMethodOriginSelectorInputPickupLocationCollectionLocations"]:c3(),["DeliveryMethodOriginSelectorRequest"]:c4(),["SharedCodec431"]:c5(),["SharedCodec432"]:c6(),["SharedCodec433"]:c7(),["SharedCodec434"]:c8(),["SharedCodec435"]:c9(),["SharedCodec436"]:c10(),["SharedCodec437"]:c11(),["SharedCodec438"]:c12(),["SharedCodec439"]:c13()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeDeliveryMethodOriginSelectorRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
