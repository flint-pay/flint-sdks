import { d8701 as c0, d8702 as c1, d8690 as c4, d8692 as c13, d8693 as c14, d8691 as c15 } from '../descriptors/data/386.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8703 as c2, d8715 as c16 } from '../descriptors/data/387.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d9383 as c3, d9380 as c30, d9381 as c31, d9382 as c32 } from '../descriptors/data/425.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8554 as c5 } from '../descriptors/data/376.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8941 as c6 } from '../descriptors/data/401.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d9559 as c7 } from '../descriptors/data/435.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d9518 as c8 } from '../descriptors/data/433.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d11885 as c9, d11886 as c10, d11887 as c11, d11888 as c12, d11884 as c38 } from '../descriptors/data/574.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d9068 as c17 } from '../descriptors/data/408.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d11892 as c18, d11893 as c19, d11894 as c20, d11895 as c21 } from '../descriptors/data/575.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d9410 as c22, d9411 as c24, d9412 as c27, d9413 as c28, d9414 as c29 } from '../descriptors/data/427.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d9402 as c23, d9403 as c25, d9404 as c26 } from '../descriptors/data/426.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d11900 as c33, d11901 as c34, d11902 as c35, d11903 as c36, d11905 as c37, d11908 as c39 } from '../descriptors/data/576.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8612 as c40 } from '../descriptors/data/380.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d11910 as c41 } from '../descriptors/data/577.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8435 as c42 } from '../descriptors/data/360.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8435 as d8435 } from '../descriptors/data/360.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8435;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["ImageInputFile"]:c0(),["ImageInputSourceURL"]:c1(),["ImageRequest"]:c2(),["InventoryRoutingSourceRequest"]:c3(),["MetadataRequest"]:c4(),["MoneyValue"]:c5(),["OrderLineItemTaxRequest"]:c6(),["SharedCodec222"]:c7(),["SharedCodec223"]:c8(),["SharedCodec3251"]:c9(),["SharedCodec3252"]:c10(),["SharedCodec3253"]:c11(),["SharedCodec3254"]:c12(),["SharedCodec3357"]:c13(),["SharedCodec3358"]:c14(),["SharedCodec3359"]:c15(),["SharedCodec3361"]:c16(),["SharedCodec3363"]:c17(),["SharedCodec3507"]:c18(),["SharedCodec3508"]:c19(),["SharedCodec3509"]:c20(),["SharedCodec3510"]:c21(),["SharedCodec552"]:c22(),["SharedCodec553"]:c23(),["SharedCodec554"]:c24(),["SharedCodec555"]:c25(),["SharedCodec556"]:c26(),["SharedCodec568"]:c27(),["SharedCodec569"]:c28(),["SharedCodec570"]:c29(),["SharedCodec662"]:c30(),["SharedCodec663"]:c31(),["SharedCodec664"]:c32(),["SharedCodec679"]:c33(),["SharedCodec680"]:c34(),["SharedCodec681"]:c35(),["SharedCodec682"]:c36(),["SubscriptionEndAfterCyclesRequest"]:c37(),["SubscriptionIntervalOptionRequest"]:c38(),["SubscriptionPlanChangeOptionRequest"]:c39(),["TextModifierRequest"]:c40(),["UpdateSubscriptionPlanLineItemRequest"]:c41(),["UpdateSubscriptionPlanRequest"]:c42()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateSubscriptionPlanRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
