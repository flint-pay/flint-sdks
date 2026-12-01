import { d8426 as c0, d8424 as c20, d8425 as c23 } from '../descriptors/data/376.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9255 as c1 } from '../descriptors/data/422.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9256 as c2, d9257 as c5, d9258 as c6, d9259 as c8, d9260 as c9, d9261 as c10, d9262 as c13, d9263 as c14, d9264 as c15, d9265 as c18, d9266 as c19, d9267 as c21, d9268 as c22 } from '../descriptors/data/423.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d293 as c3 } from '../descriptors/data/14.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9307 as c4, d9308 as c12, d9310 as c16, d9303 as c27, d9304 as c28, d9309 as c29, d9305 as c30 } from '../descriptors/data/426.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8989 as c7, d8990 as c31 } from '../descriptors/data/407.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8315 as c11 } from '../descriptors/data/369.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9311 as c17 } from '../descriptors/data/427.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9298 as c24, d9300 as c25, d9301 as c26 } from '../descriptors/data/425.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d293 as d293 } from '../descriptors/data/14.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d293;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddressRequest"]:c0(),["CreateDeliveryFulfillmentDetails"]:c1(),["CreateDigitalFulfillmentDetails"]:c2(),["CreateFulfillmentRequest"]:c3(),["CreatePackageItemRequest"]:c4(),["CreatePickupFulfillmentDetails"]:c5(),["CreateServiceFulfillmentDetails"]:c6(),["DimensionsRequest"]:c7(),["FulfillmentLineItemRequest"]:c8(),["FulfillmentPackagingRequest"]:c9(),["FulfillmentRecipientRequest"]:c10(),["MetadataRequest"]:c11(),["ReturnShipmentLineItemAllocationRequest"]:c12(),["SharedCodec1326"]:c13(),["SharedCodec1327"]:c14(),["SharedCodec1328"]:c15(),["SharedCodec1329"]:c16(),["SharedCodec1330"]:c17(),["SharedCodec1334"]:c18(),["SharedCodec1335"]:c19(),["SharedCodec2"]:c20(),["SharedCodec2964"]:c21(),["SharedCodec2965"]:c22(),["SharedCodec3"]:c23(),["SharedCodec424"]:c24(),["SharedCodec425"]:c25(),["SharedCodec426"]:c26(),["SharedCodec427"]:c27(),["SharedCodec428"]:c28(),["SharedCodec529"]:c29(),["SinglePackageCreateRequest"]:c30(),["WeightRequest"]:c31()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateFulfillmentRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
