import { d8747 as c0, d8745 as c20, d8746 as c21 } from '../descriptors/data/391.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d9583 as c1, d9584 as c2, d9585 as c5, d9586 as c6, d9587 as c8, d9588 as c9, d9589 as c10 } from '../descriptors/data/438.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d309 as c3 } from '../descriptors/data/16.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d9635 as c4, d9636 as c12, d9638 as c16, d9639 as c17, d9637 as c24, d9633 as c25 } from '../descriptors/data/442.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d9312 as c7, d9313 as c26 } from '../descriptors/data/422.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d8635 as c11 } from '../descriptors/data/383.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d9590 as c13, d9591 as c14, d9592 as c15, d9593 as c18, d9594 as c19, d9595 as c22, d9596 as c23 } from '../descriptors/data/439.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d309 as d309 } from '../descriptors/data/16.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d309;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddressRequest"]:c0(),["CreateDeliveryFulfillmentDetails"]:c1(),["CreateDigitalFulfillmentDetails"]:c2(),["CreateFulfillmentRequestLocalDelivery"]:c3(),["CreatePackageItemRequest"]:c4(),["CreatePickupFulfillmentDetails"]:c5(),["CreateServiceFulfillmentDetails"]:c6(),["DimensionsRequest"]:c7(),["FulfillmentLineItemRequest"]:c8(),["FulfillmentPackagingRequest"]:c9(),["FulfillmentRecipientRequest"]:c10(),["MetadataRequest"]:c11(),["ReturnShipmentLineItemAllocationRequest"]:c12(),["SharedCodec1351"]:c13(),["SharedCodec1352"]:c14(),["SharedCodec1353"]:c15(),["SharedCodec1354"]:c16(),["SharedCodec1355"]:c17(),["SharedCodec1359"]:c18(),["SharedCodec1360"]:c19(),["SharedCodec2"]:c20(),["SharedCodec3"]:c21(),["SharedCodec3076"]:c22(),["SharedCodec3077"]:c23(),["SharedCodec552"]:c24(),["SinglePackageCreateRequest"]:c25(),["WeightRequest"]:c26()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateFulfillmentRequestLocalDelivery(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
