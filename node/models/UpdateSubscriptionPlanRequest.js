import { d8326 as c0, d8327 as c1, d8328 as c2, d8315 as c4, d8317 as c13, d8318 as c14, d8316 as c15 } from '../descriptors/data/369.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8994 as c3, d8991 as c30, d8992 as c31, d8993 as c32 } from '../descriptors/data/407.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8185 as c5 } from '../descriptors/data/359.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8554 as c6 } from '../descriptors/data/383.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9167 as c7 } from '../descriptors/data/417.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9128 as c8 } from '../descriptors/data/415.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d11362 as c9, d11363 as c10, d11364 as c11, d11365 as c12, d11361 as c38 } from '../descriptors/data/546.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8340 as c16 } from '../descriptors/data/370.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8681 as c17 } from '../descriptors/data/390.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d11369 as c18, d11370 as c19, d11371 as c20, d11372 as c21 } from '../descriptors/data/547.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9021 as c22, d9022 as c24, d9023 as c27, d9024 as c28, d9025 as c29 } from '../descriptors/data/409.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9013 as c23, d9014 as c25, d9015 as c26 } from '../descriptors/data/408.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d11377 as c33, d11378 as c34, d11379 as c35, d11380 as c36, d11382 as c37, d11385 as c39, d11387 as c41 } from '../descriptors/data/548.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8243 as c40 } from '../descriptors/data/363.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8072 as c42 } from '../descriptors/data/345.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8072 as d8072 } from '../descriptors/data/345.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8072;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["ImageInputFile"]:c0(),["ImageInputSourceURL"]:c1(),["ImageRequest"]:c2(),["InventoryRoutingSourceRequest"]:c3(),["MetadataRequest"]:c4(),["MoneyValue"]:c5(),["OrderLineItemTaxRequest"]:c6(),["SharedCodec184"]:c7(),["SharedCodec185"]:c8(),["SharedCodec3088"]:c9(),["SharedCodec3089"]:c10(),["SharedCodec3090"]:c11(),["SharedCodec3091"]:c12(),["SharedCodec3194"]:c13(),["SharedCodec3195"]:c14(),["SharedCodec3196"]:c15(),["SharedCodec3198"]:c16(),["SharedCodec3200"]:c17(),["SharedCodec3339"]:c18(),["SharedCodec3340"]:c19(),["SharedCodec3341"]:c20(),["SharedCodec3342"]:c21(),["SharedCodec502"]:c22(),["SharedCodec503"]:c23(),["SharedCodec504"]:c24(),["SharedCodec505"]:c25(),["SharedCodec506"]:c26(),["SharedCodec518"]:c27(),["SharedCodec519"]:c28(),["SharedCodec520"]:c29(),["SharedCodec609"]:c30(),["SharedCodec610"]:c31(),["SharedCodec611"]:c32(),["SharedCodec626"]:c33(),["SharedCodec627"]:c34(),["SharedCodec628"]:c35(),["SharedCodec629"]:c36(),["SubscriptionEndAfterCyclesRequest"]:c37(),["SubscriptionIntervalOptionRequest"]:c38(),["SubscriptionPlanChangeOptionRequest"]:c39(),["TextModifierRequest"]:c40(),["UpdateSubscriptionPlanLineItemRequest"]:c41(),["UpdateSubscriptionPlanRequest"]:c42()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateSubscriptionPlanRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
