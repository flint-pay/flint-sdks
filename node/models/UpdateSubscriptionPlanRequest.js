import { d8646 as c0, d8647 as c1, d8648 as c2 } from '../descriptors/data/384.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d9317 as c3, d9314 as c30, d9315 as c31, d9316 as c32 } from '../descriptors/data/422.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d8635 as c4, d8637 as c13, d8638 as c14, d8636 as c15 } from '../descriptors/data/383.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d8505 as c5 } from '../descriptors/data/374.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d8875 as c6 } from '../descriptors/data/398.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d9493 as c7 } from '../descriptors/data/432.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d9452 as c8 } from '../descriptors/data/430.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d11794 as c9, d11795 as c10, d11796 as c11, d11797 as c12, d11793 as c38 } from '../descriptors/data/569.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d8660 as c16 } from '../descriptors/data/385.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d9002 as c17 } from '../descriptors/data/405.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d11801 as c18, d11802 as c19, d11803 as c20, d11804 as c21 } from '../descriptors/data/570.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d9344 as c22, d9345 as c24, d9346 as c27, d9347 as c28, d9348 as c29 } from '../descriptors/data/424.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d9336 as c23, d9337 as c25, d9338 as c26 } from '../descriptors/data/423.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d11809 as c33, d11810 as c34, d11811 as c35, d11812 as c36, d11814 as c37, d11817 as c39, d11819 as c41 } from '../descriptors/data/571.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d8563 as c40 } from '../descriptors/data/378.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d8378 as c42 } from '../descriptors/data/356.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d8378 as d8378 } from '../descriptors/data/356.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8378;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["ImageInputFile"]:c0(),["ImageInputSourceURL"]:c1(),["ImageRequest"]:c2(),["InventoryRoutingSourceRequest"]:c3(),["MetadataRequest"]:c4(),["MoneyValue"]:c5(),["OrderLineItemTaxRequest"]:c6(),["SharedCodec202"]:c7(),["SharedCodec203"]:c8(),["SharedCodec3200"]:c9(),["SharedCodec3201"]:c10(),["SharedCodec3202"]:c11(),["SharedCodec3203"]:c12(),["SharedCodec3306"]:c13(),["SharedCodec3307"]:c14(),["SharedCodec3308"]:c15(),["SharedCodec3310"]:c16(),["SharedCodec3312"]:c17(),["SharedCodec3456"]:c18(),["SharedCodec3457"]:c19(),["SharedCodec3458"]:c20(),["SharedCodec3459"]:c21(),["SharedCodec525"]:c22(),["SharedCodec526"]:c23(),["SharedCodec527"]:c24(),["SharedCodec528"]:c25(),["SharedCodec529"]:c26(),["SharedCodec541"]:c27(),["SharedCodec542"]:c28(),["SharedCodec543"]:c29(),["SharedCodec632"]:c30(),["SharedCodec633"]:c31(),["SharedCodec634"]:c32(),["SharedCodec649"]:c33(),["SharedCodec650"]:c34(),["SharedCodec651"]:c35(),["SharedCodec652"]:c36(),["SubscriptionEndAfterCyclesRequest"]:c37(),["SubscriptionIntervalOptionRequest"]:c38(),["SubscriptionPlanChangeOptionRequest"]:c39(),["TextModifierRequest"]:c40(),["UpdateSubscriptionPlanLineItemRequest"]:c41(),["UpdateSubscriptionPlanRequest"]:c42()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateSubscriptionPlanRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
