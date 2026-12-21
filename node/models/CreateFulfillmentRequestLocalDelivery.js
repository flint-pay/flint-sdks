import { d8811 as c0, d8809 as c20, d8810 as c21 } from '../descriptors/data/393.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d9649 as c1, d9650 as c2, d9651 as c5, d9652 as c6, d9653 as c8, d9654 as c9, d9655 as c10 } from '../descriptors/data/441.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d319 as c3 } from '../descriptors/data/16.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d9701 as c4, d9702 as c12, d9704 as c16, d9705 as c17, d9703 as c24, d9699 as c25 } from '../descriptors/data/445.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d9376 as c7, d9377 as c26 } from '../descriptors/data/425.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8688 as c11 } from '../descriptors/data/386.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d9656 as c13, d9657 as c14, d9658 as c15, d9659 as c18, d9660 as c19, d9661 as c22, d9662 as c23 } from '../descriptors/data/442.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d319 as d319 } from '../descriptors/data/16.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d319;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddressRequest"]:c0(),["CreateDeliveryFulfillmentDetails"]:c1(),["CreateDigitalFulfillmentDetails"]:c2(),["CreateFulfillmentRequestLocalDelivery"]:c3(),["CreatePackageItemRequest"]:c4(),["CreatePickupFulfillmentDetails"]:c5(),["CreateServiceFulfillmentDetails"]:c6(),["DimensionsRequest"]:c7(),["FulfillmentLineItemRequest"]:c8(),["FulfillmentPackagingRequest"]:c9(),["FulfillmentRecipientRequest"]:c10(),["MetadataRequest"]:c11(),["ReturnShipmentLineItemAllocationRequest"]:c12(),["SharedCodec1382"]:c13(),["SharedCodec1383"]:c14(),["SharedCodec1384"]:c15(),["SharedCodec1385"]:c16(),["SharedCodec1386"]:c17(),["SharedCodec1390"]:c18(),["SharedCodec1391"]:c19(),["SharedCodec2"]:c20(),["SharedCodec3"]:c21(),["SharedCodec3130"]:c22(),["SharedCodec3131"]:c23(),["SharedCodec579"]:c24(),["SinglePackageCreateRequest"]:c25(),["WeightRequest"]:c26()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateFulfillmentRequestLocalDelivery(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
