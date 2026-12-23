import { d8796 as c0, d8794 as c20, d8795 as c21 } from '../descriptors/data/392.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9627 as c1 } from '../descriptors/data/439.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9628 as c2, d9629 as c5, d9630 as c6, d9631 as c8, d9632 as c9, d9633 as c10, d9634 as c13, d9635 as c14, d9636 as c15, d9637 as c18, d9638 as c19, d9639 as c22, d9640 as c23 } from '../descriptors/data/440.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d315 as c3 } from '../descriptors/data/15.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9679 as c4, d9680 as c12, d9682 as c16, d9674 as c26, d9675 as c27, d9676 as c28, d9681 as c29, d9677 as c30 } from '../descriptors/data/443.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9361 as c7, d9362 as c31 } from '../descriptors/data/424.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8673 as c11 } from '../descriptors/data/385.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9683 as c17 } from '../descriptors/data/444.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9672 as c24, d9673 as c25 } from '../descriptors/data/442.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d315 as d315 } from '../descriptors/data/15.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d315;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddressRequest"]:c0(),["CreateDeliveryFulfillmentDetails"]:c1(),["CreateDigitalFulfillmentDetails"]:c2(),["CreateFulfillmentRequest"]:c3(),["CreatePackageItemRequest"]:c4(),["CreatePickupFulfillmentDetails"]:c5(),["CreateServiceFulfillmentDetails"]:c6(),["DimensionsRequest"]:c7(),["FulfillmentLineItemRequest"]:c8(),["FulfillmentPackagingRequest"]:c9(),["FulfillmentRecipientRequest"]:c10(),["MetadataRequest"]:c11(),["ReturnShipmentLineItemAllocationRequest"]:c12(),["SharedCodec1380"]:c13(),["SharedCodec1381"]:c14(),["SharedCodec1382"]:c15(),["SharedCodec1383"]:c16(),["SharedCodec1384"]:c17(),["SharedCodec1388"]:c18(),["SharedCodec1389"]:c19(),["SharedCodec2"]:c20(),["SharedCodec3"]:c21(),["SharedCodec3126"]:c22(),["SharedCodec3127"]:c23(),["SharedCodec473"]:c24(),["SharedCodec474"]:c25(),["SharedCodec475"]:c26(),["SharedCodec476"]:c27(),["SharedCodec477"]:c28(),["SharedCodec579"]:c29(),["SinglePackageCreateRequest"]:c30(),["WeightRequest"]:c31()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateFulfillmentRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
