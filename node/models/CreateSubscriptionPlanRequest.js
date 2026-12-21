import { d461 as c0 } from '../descriptors/data/28.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8699 as c1, d8700 as c2, d8688 as c5 } from '../descriptors/data/386.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8701 as c3 } from '../descriptors/data/387.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d9381 as c4, d9378 as c25, d9379 as c26, d9380 as c27 } from '../descriptors/data/425.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8552 as c6 } from '../descriptors/data/376.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8939 as c7 } from '../descriptors/data/401.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d9557 as c8 } from '../descriptors/data/435.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d9516 as c9 } from '../descriptors/data/433.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d11885 as c10, d11886 as c11, d11887 as c12, d11888 as c13, d11884 as c33 } from '../descriptors/data/574.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d11889 as c14, d11890 as c15, d11891 as c16 } from '../descriptors/data/575.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d9408 as c17, d9409 as c19, d9410 as c22, d9411 as c23, d9412 as c24 } from '../descriptors/data/427.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d9400 as c18, d9401 as c20, d9402 as c21 } from '../descriptors/data/426.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d11900 as c28, d11901 as c29, d11902 as c30, d11903 as c31, d11905 as c32, d11908 as c34, d11909 as c35 } from '../descriptors/data/576.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8610 as c36 } from '../descriptors/data/380.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d461 as d461 } from '../descriptors/data/28.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d461;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateSubscriptionPlanRequest"]:c0(),["ImageInputFile"]:c1(),["ImageInputSourceURL"]:c2(),["ImageRequest"]:c3(),["InventoryRoutingSourceRequest"]:c4(),["MetadataRequest"]:c5(),["MoneyValue"]:c6(),["OrderLineItemTaxRequest"]:c7(),["SharedCodec222"]:c8(),["SharedCodec223"]:c9(),["SharedCodec3255"]:c10(),["SharedCodec3256"]:c11(),["SharedCodec3257"]:c12(),["SharedCodec3258"]:c13(),["SharedCodec3260"]:c14(),["SharedCodec3261"]:c15(),["SharedCodec3262"]:c16(),["SharedCodec552"]:c17(),["SharedCodec553"]:c18(),["SharedCodec554"]:c19(),["SharedCodec555"]:c20(),["SharedCodec556"]:c21(),["SharedCodec568"]:c22(),["SharedCodec569"]:c23(),["SharedCodec570"]:c24(),["SharedCodec662"]:c25(),["SharedCodec663"]:c26(),["SharedCodec664"]:c27(),["SharedCodec679"]:c28(),["SharedCodec680"]:c29(),["SharedCodec681"]:c30(),["SharedCodec682"]:c31(),["SubscriptionEndAfterCyclesRequest"]:c32(),["SubscriptionIntervalOptionRequest"]:c33(),["SubscriptionPlanChangeOptionRequest"]:c34(),["SubscriptionPlanLineItemRequest"]:c35(),["TextModifierRequest"]:c36()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateSubscriptionPlanRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
