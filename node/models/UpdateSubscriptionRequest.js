import { d8811 as c0, d8809 as c3, d8798 as c6, d8810 as c8 } from '../descriptors/data/393.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d9559 as c1 } from '../descriptors/data/435.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8552 as c2 } from '../descriptors/data/376.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10606 as c4, d10608 as c32 } from '../descriptors/data/497.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8928 as c5, d8929 as c7, d8940 as c25, d8941 as c26 } from '../descriptors/data/401.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d11957 as c9, d11958 as c10, d11939 as c28, d11940 as c29 } from '../descriptors/data/579.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10508 as c11, d10509 as c12, d10510 as c31 } from '../descriptors/data/491.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d11934 as c13, d11935 as c14, d11938 as c27 } from '../descriptors/data/578.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8690 as c15, d8691 as c16, d8689 as c17 } from '../descriptors/data/386.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10158 as c18, d10159 as c19, d10160 as c20 } from '../descriptors/data/468.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d11962 as c21, d11963 as c22, d11964 as c23, d11965 as c24 } from '../descriptors/data/580.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d11991 as c30 } from '../descriptors/data/582.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8434 as c33 } from '../descriptors/data/360.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8434 as d8434 } from '../descriptors/data/360.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8434;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddressRequest"]:c0(),["DeliverySelectionRecipientRequest"]:c1(),["MoneyValue"]:c2(),["SharedCodec2"]:c3(),["SharedCodec202"]:c4(),["SharedCodec264"]:c5(),["SharedCodec2648"]:c6(),["SharedCodec265"]:c7(),["SharedCodec3"]:c8(),["SharedCodec3174"]:c9(),["SharedCodec3175"]:c10(),["SharedCodec3193"]:c11(),["SharedCodec3194"]:c12(),["SharedCodec3279"]:c13(),["SharedCodec3280"]:c14(),["SharedCodec3361"]:c15(),["SharedCodec3362"]:c16(),["SharedCodec3363"]:c17(),["SharedCodec3401"]:c18(),["SharedCodec3402"]:c19(),["SharedCodec3404"]:c20(),["SharedCodec3515"]:c21(),["SharedCodec3516"]:c22(),["SharedCodec3517"]:c23(),["SharedCodec3518"]:c24(),["SharedCodec361"]:c25(),["SharedCodec362"]:c26(),["SharedCodec690"]:c27(),["SharedCodec691"]:c28(),["SharedCodec692"]:c29(),["SubscriptionBillingScheduleUpdateRequest"]:c30(),["SubscriptionDeliveryDestinationRequest"]:c31(),["SubscriptionDeliveryRequest"]:c32(),["UpdateSubscriptionRequest"]:c33()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateSubscriptionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
