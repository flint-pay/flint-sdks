import { d432 as c0 } from '../descriptors/data/26.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8326 as c1, d8327 as c2, d8328 as c3, d8315 as c5 } from '../descriptors/data/369.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8994 as c4, d8991 as c25, d8992 as c26, d8993 as c27 } from '../descriptors/data/407.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8185 as c6 } from '../descriptors/data/359.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8554 as c7 } from '../descriptors/data/383.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9167 as c8 } from '../descriptors/data/417.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9128 as c9 } from '../descriptors/data/415.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d11362 as c10, d11363 as c11, d11364 as c12, d11365 as c13, d11366 as c14, d11361 as c33 } from '../descriptors/data/546.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d11367 as c15, d11368 as c16 } from '../descriptors/data/547.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9021 as c17, d9022 as c19, d9023 as c22, d9024 as c23, d9025 as c24 } from '../descriptors/data/409.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9013 as c18, d9014 as c20, d9015 as c21 } from '../descriptors/data/408.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d11377 as c28, d11378 as c29, d11379 as c30, d11380 as c31, d11382 as c32, d11385 as c34, d11386 as c35 } from '../descriptors/data/548.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8243 as c36 } from '../descriptors/data/363.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d432 as d432 } from '../descriptors/data/26.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d432;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateSubscriptionPlanRequest"]:c0(),["ImageInputFile"]:c1(),["ImageInputSourceURL"]:c2(),["ImageRequest"]:c3(),["InventoryRoutingSourceRequest"]:c4(),["MetadataRequest"]:c5(),["MoneyValue"]:c6(),["OrderLineItemTaxRequest"]:c7(),["SharedCodec184"]:c8(),["SharedCodec185"]:c9(),["SharedCodec3088"]:c10(),["SharedCodec3089"]:c11(),["SharedCodec3090"]:c12(),["SharedCodec3091"]:c13(),["SharedCodec3093"]:c14(),["SharedCodec3094"]:c15(),["SharedCodec3095"]:c16(),["SharedCodec502"]:c17(),["SharedCodec503"]:c18(),["SharedCodec504"]:c19(),["SharedCodec505"]:c20(),["SharedCodec506"]:c21(),["SharedCodec518"]:c22(),["SharedCodec519"]:c23(),["SharedCodec520"]:c24(),["SharedCodec609"]:c25(),["SharedCodec610"]:c26(),["SharedCodec611"]:c27(),["SharedCodec626"]:c28(),["SharedCodec627"]:c29(),["SharedCodec628"]:c30(),["SharedCodec629"]:c31(),["SubscriptionEndAfterCyclesRequest"]:c32(),["SubscriptionIntervalOptionRequest"]:c33(),["SubscriptionPlanChangeOptionRequest"]:c34(),["SubscriptionPlanLineItemRequest"]:c35(),["TextModifierRequest"]:c36()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateSubscriptionPlanRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
