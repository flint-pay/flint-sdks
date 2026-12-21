import { d8819 as c0, d8817 as c3, d8806 as c6, d8818 as c8 } from '../descriptors/data/394.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9567 as c1 } from '../descriptors/data/436.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8560 as c2 } from '../descriptors/data/377.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10612 as c4, d10614 as c32 } from '../descriptors/data/498.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8936 as c5, d8937 as c7, d8948 as c25, d8949 as c26 } from '../descriptors/data/402.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11963 as c9, d11964 as c10, d11945 as c28, d11946 as c29 } from '../descriptors/data/580.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10514 as c11, d10515 as c12, d10516 as c31 } from '../descriptors/data/492.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11940 as c13, d11941 as c14, d11944 as c27 } from '../descriptors/data/579.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8698 as c15, d8699 as c16, d8697 as c17 } from '../descriptors/data/387.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10164 as c18, d10165 as c19, d10166 as c20 } from '../descriptors/data/469.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11968 as c21, d11969 as c22, d11970 as c23, d11971 as c24 } from '../descriptors/data/581.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11997 as c30 } from '../descriptors/data/583.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8436 as c33 } from '../descriptors/data/360.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8436 as d8436 } from '../descriptors/data/360.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8436;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddressRequest"]:c0(),["DeliverySelectionRecipientRequest"]:c1(),["MoneyValue"]:c2(),["SharedCodec2"]:c3(),["SharedCodec202"]:c4(),["SharedCodec264"]:c5(),["SharedCodec2645"]:c6(),["SharedCodec265"]:c7(),["SharedCodec3"]:c8(),["SharedCodec3170"]:c9(),["SharedCodec3171"]:c10(),["SharedCodec3189"]:c11(),["SharedCodec3190"]:c12(),["SharedCodec3275"]:c13(),["SharedCodec3276"]:c14(),["SharedCodec3357"]:c15(),["SharedCodec3358"]:c16(),["SharedCodec3359"]:c17(),["SharedCodec3397"]:c18(),["SharedCodec3398"]:c19(),["SharedCodec3400"]:c20(),["SharedCodec3511"]:c21(),["SharedCodec3512"]:c22(),["SharedCodec3513"]:c23(),["SharedCodec3514"]:c24(),["SharedCodec361"]:c25(),["SharedCodec362"]:c26(),["SharedCodec690"]:c27(),["SharedCodec691"]:c28(),["SharedCodec692"]:c29(),["SubscriptionBillingScheduleUpdateRequest"]:c30(),["SubscriptionDeliveryDestinationRequest"]:c31(),["SubscriptionDeliveryRequest"]:c32(),["UpdateSubscriptionRequest"]:c33()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateSubscriptionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
