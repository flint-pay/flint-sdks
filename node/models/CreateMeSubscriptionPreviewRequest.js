import { d8811 as c0, d8809 as c3, d8810 as c6 } from '../descriptors/data/393.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d366 as c1 } from '../descriptors/data/19.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d9559 as c2 } from '../descriptors/data/435.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8928 as c4, d8929 as c5 } from '../descriptors/data/401.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10508 as c7, d10509 as c8, d10510 as c14 } from '../descriptors/data/491.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10487 as c9, d10488 as c10, d10489 as c11, d10490 as c12, d10491 as c13, d10492 as c17 } from '../descriptors/data/490.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10608 as c15, d10610 as c16 } from '../descriptors/data/497.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d366 as d366 } from '../descriptors/data/19.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d366;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddressRequest"]:c0(),["CreateMeSubscriptionPreviewRequest"]:c1(),["DeliverySelectionRecipientRequest"]:c2(),["SharedCodec2"]:c3(),["SharedCodec264"]:c4(),["SharedCodec265"]:c5(),["SharedCodec3"]:c6(),["SharedCodec3193"]:c7(),["SharedCodec3194"]:c8(),["SharedCodec532"]:c9(),["SharedCodec533"]:c10(),["SharedCodec534"]:c11(),["SharedCodec535"]:c12(),["SharedCodec536"]:c13(),["SubscriptionDeliveryDestinationRequest"]:c14(),["SubscriptionDeliveryRequest"]:c15(),["SubscriptionQuantityChangeLineItemRequest"]:c16(),["SubscriptionSwapPreviewRequest"]:c17()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateMeSubscriptionPreviewRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
