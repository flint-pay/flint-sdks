import { d8811 as c0, d8809 as c20, d8810 as c21 } from '../descriptors/data/393.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d9650 as c1, d9651 as c2, d9652 as c5, d9653 as c6, d9654 as c8, d9655 as c9, d9656 as c10 } from '../descriptors/data/441.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d317 as c3 } from '../descriptors/data/15.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d9702 as c4, d9703 as c12, d9705 as c16, d9706 as c17, d9699 as c28, d9704 as c29, d9700 as c30 } from '../descriptors/data/445.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d9376 as c7, d9377 as c31 } from '../descriptors/data/425.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8688 as c11 } from '../descriptors/data/386.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d9657 as c13, d9658 as c14, d9659 as c15, d9660 as c18, d9661 as c19, d9662 as c22, d9663 as c23 } from '../descriptors/data/442.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d9695 as c24, d9696 as c25, d9697 as c26, d9698 as c27 } from '../descriptors/data/444.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d317 as d317 } from '../descriptors/data/15.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d317;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddressRequest"]:c0(),["CreateDeliveryFulfillmentDetails"]:c1(),["CreateDigitalFulfillmentDetails"]:c2(),["CreateFulfillmentRequest"]:c3(),["CreatePackageItemRequest"]:c4(),["CreatePickupFulfillmentDetails"]:c5(),["CreateServiceFulfillmentDetails"]:c6(),["DimensionsRequest"]:c7(),["FulfillmentLineItemRequest"]:c8(),["FulfillmentPackagingRequest"]:c9(),["FulfillmentRecipientRequest"]:c10(),["MetadataRequest"]:c11(),["ReturnShipmentLineItemAllocationRequest"]:c12(),["SharedCodec1387"]:c13(),["SharedCodec1388"]:c14(),["SharedCodec1389"]:c15(),["SharedCodec1390"]:c16(),["SharedCodec1391"]:c17(),["SharedCodec1395"]:c18(),["SharedCodec1396"]:c19(),["SharedCodec2"]:c20(),["SharedCodec3"]:c21(),["SharedCodec3132"]:c22(),["SharedCodec3133"]:c23(),["SharedCodec473"]:c24(),["SharedCodec474"]:c25(),["SharedCodec475"]:c26(),["SharedCodec476"]:c27(),["SharedCodec477"]:c28(),["SharedCodec579"]:c29(),["SinglePackageCreateRequest"]:c30(),["WeightRequest"]:c31()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateFulfillmentRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
