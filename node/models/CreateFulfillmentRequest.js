import { d8796 as c0, d8794 as c20, d8795 as c21 } from '../descriptors/data/392.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9629 as c1, d9630 as c2, d9631 as c5, d9632 as c6, d9633 as c8, d9634 as c9, d9635 as c10 } from '../descriptors/data/440.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d315 as c3 } from '../descriptors/data/15.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9681 as c4, d9682 as c12, d9684 as c16, d9685 as c17, d9678 as c28, d9683 as c29, d9679 as c30 } from '../descriptors/data/444.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9361 as c7, d9362 as c31 } from '../descriptors/data/424.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8673 as c11 } from '../descriptors/data/385.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9636 as c13, d9637 as c14, d9638 as c15, d9639 as c18, d9640 as c19, d9641 as c22, d9642 as c23 } from '../descriptors/data/441.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9674 as c24, d9675 as c25, d9676 as c26, d9677 as c27 } from '../descriptors/data/443.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d315 as d315 } from '../descriptors/data/15.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d315;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddressRequest"]:c0(),["CreateDeliveryFulfillmentDetails"]:c1(),["CreateDigitalFulfillmentDetails"]:c2(),["CreateFulfillmentRequest"]:c3(),["CreatePackageItemRequest"]:c4(),["CreatePickupFulfillmentDetails"]:c5(),["CreateServiceFulfillmentDetails"]:c6(),["DimensionsRequest"]:c7(),["FulfillmentLineItemRequest"]:c8(),["FulfillmentPackagingRequest"]:c9(),["FulfillmentRecipientRequest"]:c10(),["MetadataRequest"]:c11(),["ReturnShipmentLineItemAllocationRequest"]:c12(),["SharedCodec1378"]:c13(),["SharedCodec1379"]:c14(),["SharedCodec1380"]:c15(),["SharedCodec1381"]:c16(),["SharedCodec1382"]:c17(),["SharedCodec1386"]:c18(),["SharedCodec1387"]:c19(),["SharedCodec2"]:c20(),["SharedCodec3"]:c21(),["SharedCodec3127"]:c22(),["SharedCodec3128"]:c23(),["SharedCodec471"]:c24(),["SharedCodec472"]:c25(),["SharedCodec473"]:c26(),["SharedCodec474"]:c27(),["SharedCodec475"]:c28(),["SharedCodec577"]:c29(),["SinglePackageCreateRequest"]:c30(),["WeightRequest"]:c31()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateFulfillmentRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
