import { d8412 as c0, d8410 as c20, d8411 as c23 } from '../descriptors/data/376.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d9236 as c1 } from '../descriptors/data/421.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d9237 as c2, d9238 as c5, d9239 as c6, d9240 as c8, d9241 as c9, d9242 as c10, d9243 as c13, d9244 as c14, d9245 as c15, d9246 as c18, d9247 as c19, d9248 as c21, d9249 as c22 } from '../descriptors/data/422.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d293 as c3 } from '../descriptors/data/14.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d9288 as c4, d9289 as c12, d9291 as c16, d9284 as c27, d9285 as c28, d9290 as c29, d9286 as c30 } from '../descriptors/data/425.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8970 as c7, d8971 as c31 } from '../descriptors/data/406.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8301 as c11 } from '../descriptors/data/369.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d9292 as c17 } from '../descriptors/data/426.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d9279 as c24, d9281 as c25, d9282 as c26 } from '../descriptors/data/424.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d293 as d293 } from '../descriptors/data/14.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d293;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddressRequest"]:c0(),["CreateDeliveryFulfillmentDetails"]:c1(),["CreateDigitalFulfillmentDetails"]:c2(),["CreateFulfillmentRequest"]:c3(),["CreatePackageItemRequest"]:c4(),["CreatePickupFulfillmentDetails"]:c5(),["CreateServiceFulfillmentDetails"]:c6(),["DimensionsRequest"]:c7(),["FulfillmentLineItemRequest"]:c8(),["FulfillmentPackagingRequest"]:c9(),["FulfillmentRecipientRequest"]:c10(),["MetadataRequest"]:c11(),["ReturnShipmentLineItemAllocationRequest"]:c12(),["SharedCodec1323"]:c13(),["SharedCodec1324"]:c14(),["SharedCodec1325"]:c15(),["SharedCodec1326"]:c16(),["SharedCodec1327"]:c17(),["SharedCodec1331"]:c18(),["SharedCodec1332"]:c19(),["SharedCodec2"]:c20(),["SharedCodec2962"]:c21(),["SharedCodec2963"]:c22(),["SharedCodec3"]:c23(),["SharedCodec423"]:c24(),["SharedCodec424"]:c25(),["SharedCodec425"]:c26(),["SharedCodec426"]:c27(),["SharedCodec427"]:c28(),["SharedCodec528"]:c29(),["SinglePackageCreateRequest"]:c30(),["WeightRequest"]:c31()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateFulfillmentRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
