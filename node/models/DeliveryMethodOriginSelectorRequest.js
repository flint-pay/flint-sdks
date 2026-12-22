import { d9258 as c0, d9259 as c1, d9260 as c2, d9261 as c3, d9262 as c4 } from '../descriptors/data/419.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9304 as c5, d9305 as c6, d9306 as c7, d9307 as c8, d9308 as c9, d9309 as c10, d9310 as c11, d9311 as c12, d9312 as c13 } from '../descriptors/data/421.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9262 as d9262 } from '../descriptors/data/419.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9262;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["DeliveryMethodOriginSelectorInputAllocatedOriginGroupDeliveryLocationSet"]:c0(),["DeliveryMethodOriginSelectorInputAllocatedOriginGroupLocations"]:c1(),["DeliveryMethodOriginSelectorInputPickupLocationCollectionDeliveryLocationSet"]:c2(),["DeliveryMethodOriginSelectorInputPickupLocationCollectionLocations"]:c3(),["DeliveryMethodOriginSelectorRequest"]:c4(),["SharedCodec455"]:c5(),["SharedCodec456"]:c6(),["SharedCodec457"]:c7(),["SharedCodec458"]:c8(),["SharedCodec459"]:c9(),["SharedCodec460"]:c10(),["SharedCodec461"]:c11(),["SharedCodec462"]:c12(),["SharedCodec463"]:c13()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeDeliveryMethodOriginSelectorRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
