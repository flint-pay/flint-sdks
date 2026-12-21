import { d8813 as c0, d8811 as c3, d8800 as c6, d8812 as c8 } from '../descriptors/data/393.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d9561 as c1 } from '../descriptors/data/435.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8554 as c2 } from '../descriptors/data/376.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d10606 as c4, d10608 as c32 } from '../descriptors/data/497.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8930 as c5, d8931 as c7, d8942 as c25, d8943 as c26 } from '../descriptors/data/401.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d11957 as c9, d11958 as c10, d11939 as c28, d11940 as c29 } from '../descriptors/data/579.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d10508 as c11, d10509 as c12, d10510 as c31 } from '../descriptors/data/491.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d11934 as c13, d11935 as c14, d11938 as c27 } from '../descriptors/data/578.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8692 as c15, d8693 as c16, d8691 as c17 } from '../descriptors/data/386.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d10158 as c18, d10159 as c19, d10160 as c20 } from '../descriptors/data/468.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d11962 as c21, d11963 as c22, d11964 as c23, d11965 as c24 } from '../descriptors/data/580.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d11991 as c30 } from '../descriptors/data/582.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8436 as c33 } from '../descriptors/data/360.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8436 as d8436 } from '../descriptors/data/360.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8436;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddressRequest"]:c0(),["DeliverySelectionRecipientRequest"]:c1(),["MoneyValue"]:c2(),["SharedCodec2"]:c3(),["SharedCodec202"]:c4(),["SharedCodec264"]:c5(),["SharedCodec2644"]:c6(),["SharedCodec265"]:c7(),["SharedCodec3"]:c8(),["SharedCodec3170"]:c9(),["SharedCodec3171"]:c10(),["SharedCodec3189"]:c11(),["SharedCodec3190"]:c12(),["SharedCodec3275"]:c13(),["SharedCodec3276"]:c14(),["SharedCodec3357"]:c15(),["SharedCodec3358"]:c16(),["SharedCodec3359"]:c17(),["SharedCodec3397"]:c18(),["SharedCodec3398"]:c19(),["SharedCodec3400"]:c20(),["SharedCodec3511"]:c21(),["SharedCodec3512"]:c22(),["SharedCodec3513"]:c23(),["SharedCodec3514"]:c24(),["SharedCodec361"]:c25(),["SharedCodec362"]:c26(),["SharedCodec690"]:c27(),["SharedCodec691"]:c28(),["SharedCodec692"]:c29(),["SubscriptionBillingScheduleUpdateRequest"]:c30(),["SubscriptionDeliveryDestinationRequest"]:c31(),["SubscriptionDeliveryRequest"]:c32(),["UpdateSubscriptionRequest"]:c33()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateSubscriptionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
