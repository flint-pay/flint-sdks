import { d8783 as c0, d8781 as c20, d8782 as c21 } from '../descriptors/data/393.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9618 as c1, d9619 as c2, d9620 as c5, d9621 as c6, d9622 as c8, d9623 as c9, d9624 as c10 } from '../descriptors/data/440.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d309 as c3 } from '../descriptors/data/15.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9670 as c4, d9671 as c12, d9673 as c16, d9674 as c17, d9667 as c28, d9672 as c29, d9668 as c30 } from '../descriptors/data/444.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9347 as c7, d9348 as c31 } from '../descriptors/data/424.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8660 as c11 } from '../descriptors/data/385.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9625 as c13, d9626 as c14, d9627 as c15, d9628 as c18, d9629 as c19, d9630 as c22, d9631 as c23 } from '../descriptors/data/441.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9663 as c24, d9664 as c25, d9665 as c26, d9666 as c27 } from '../descriptors/data/443.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d309 as d309 } from '../descriptors/data/15.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d309;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddressRequest"]:c0(),["CreateDeliveryFulfillmentDetails"]:c1(),["CreateDigitalFulfillmentDetails"]:c2(),["CreateFulfillmentRequest"]:c3(),["CreatePackageItemRequest"]:c4(),["CreatePickupFulfillmentDetails"]:c5(),["CreateServiceFulfillmentDetails"]:c6(),["DimensionsRequest"]:c7(),["FulfillmentLineItemRequest"]:c8(),["FulfillmentPackagingRequest"]:c9(),["FulfillmentRecipientRequest"]:c10(),["MetadataRequest"]:c11(),["ReturnShipmentLineItemAllocationRequest"]:c12(),["SharedCodec1363"]:c13(),["SharedCodec1364"]:c14(),["SharedCodec1365"]:c15(),["SharedCodec1366"]:c16(),["SharedCodec1367"]:c17(),["SharedCodec1371"]:c18(),["SharedCodec1372"]:c19(),["SharedCodec2"]:c20(),["SharedCodec3"]:c21(),["SharedCodec3095"]:c22(),["SharedCodec3096"]:c23(),["SharedCodec455"]:c24(),["SharedCodec456"]:c25(),["SharedCodec457"]:c26(),["SharedCodec458"]:c27(),["SharedCodec459"]:c28(),["SharedCodec561"]:c29(),["SinglePackageCreateRequest"]:c30(),["WeightRequest"]:c31()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateFulfillmentRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
