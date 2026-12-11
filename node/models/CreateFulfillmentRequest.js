import { d8747 as c0, d8745 as c20, d8746 as c21 } from '../descriptors/data/391.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d9583 as c1, d9584 as c2, d9585 as c5, d9586 as c6, d9587 as c8, d9588 as c9, d9589 as c10 } from '../descriptors/data/438.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d307 as c3 } from '../descriptors/data/15.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d9635 as c4, d9636 as c12, d9638 as c16, d9639 as c17, d9632 as c28, d9637 as c29, d9633 as c30 } from '../descriptors/data/442.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d9312 as c7, d9313 as c31 } from '../descriptors/data/422.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d8635 as c11 } from '../descriptors/data/383.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d9590 as c13, d9591 as c14, d9592 as c15, d9593 as c18, d9594 as c19, d9595 as c22, d9596 as c23 } from '../descriptors/data/439.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d9628 as c24, d9629 as c25, d9630 as c26, d9631 as c27 } from '../descriptors/data/441.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d307 as d307 } from '../descriptors/data/15.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d307;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddressRequest"]:c0(),["CreateDeliveryFulfillmentDetails"]:c1(),["CreateDigitalFulfillmentDetails"]:c2(),["CreateFulfillmentRequest"]:c3(),["CreatePackageItemRequest"]:c4(),["CreatePickupFulfillmentDetails"]:c5(),["CreateServiceFulfillmentDetails"]:c6(),["DimensionsRequest"]:c7(),["FulfillmentLineItemRequest"]:c8(),["FulfillmentPackagingRequest"]:c9(),["FulfillmentRecipientRequest"]:c10(),["MetadataRequest"]:c11(),["ReturnShipmentLineItemAllocationRequest"]:c12(),["SharedCodec1351"]:c13(),["SharedCodec1352"]:c14(),["SharedCodec1353"]:c15(),["SharedCodec1354"]:c16(),["SharedCodec1355"]:c17(),["SharedCodec1359"]:c18(),["SharedCodec1360"]:c19(),["SharedCodec2"]:c20(),["SharedCodec3"]:c21(),["SharedCodec3076"]:c22(),["SharedCodec3077"]:c23(),["SharedCodec447"]:c24(),["SharedCodec448"]:c25(),["SharedCodec449"]:c26(),["SharedCodec450"]:c27(),["SharedCodec451"]:c28(),["SharedCodec552"]:c29(),["SinglePackageCreateRequest"]:c30(),["WeightRequest"]:c31()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateFulfillmentRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
