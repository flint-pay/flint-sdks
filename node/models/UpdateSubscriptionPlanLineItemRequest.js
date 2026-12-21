import { d8688 as c0 } from '../descriptors/data/386.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8552 as c1 } from '../descriptors/data/376.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8939 as c2 } from '../descriptors/data/401.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d9557 as c3 } from '../descriptors/data/435.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d9516 as c4 } from '../descriptors/data/433.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d11885 as c5, d11886 as c6, d11887 as c7, d11888 as c8 } from '../descriptors/data/574.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d11892 as c9, d11893 as c10, d11894 as c11 } from '../descriptors/data/575.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d9408 as c12, d9409 as c14, d9410 as c17, d9411 as c18, d9412 as c19 } from '../descriptors/data/427.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d9400 as c13, d9401 as c15, d9402 as c16 } from '../descriptors/data/426.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8610 as c20 } from '../descriptors/data/380.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d11910 as c21 } from '../descriptors/data/577.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d11910 as d11910 } from '../descriptors/data/577.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11910;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MetadataRequest"]:c0(),["MoneyValue"]:c1(),["OrderLineItemTaxRequest"]:c2(),["SharedCodec222"]:c3(),["SharedCodec223"]:c4(),["SharedCodec3255"]:c5(),["SharedCodec3256"]:c6(),["SharedCodec3257"]:c7(),["SharedCodec3258"]:c8(),["SharedCodec3511"]:c9(),["SharedCodec3512"]:c10(),["SharedCodec3513"]:c11(),["SharedCodec552"]:c12(),["SharedCodec553"]:c13(),["SharedCodec554"]:c14(),["SharedCodec555"]:c15(),["SharedCodec556"]:c16(),["SharedCodec568"]:c17(),["SharedCodec569"]:c18(),["SharedCodec570"]:c19(),["TextModifierRequest"]:c20(),["UpdateSubscriptionPlanLineItemRequest"]:c21()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateSubscriptionPlanLineItemRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
