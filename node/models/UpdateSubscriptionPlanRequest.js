import { d8707 as c0, d8708 as c1, d8696 as c4, d8698 as c13, d8699 as c14, d8697 as c15 } from '../descriptors/data/387.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8709 as c2, d8721 as c16 } from '../descriptors/data/388.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9389 as c3, d9386 as c30, d9387 as c31, d9388 as c32 } from '../descriptors/data/426.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8560 as c5 } from '../descriptors/data/377.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8947 as c6 } from '../descriptors/data/402.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9565 as c7 } from '../descriptors/data/436.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9524 as c8 } from '../descriptors/data/434.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11891 as c9, d11892 as c10, d11893 as c11, d11894 as c12, d11890 as c38 } from '../descriptors/data/575.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9074 as c17 } from '../descriptors/data/409.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11898 as c18, d11899 as c19, d11900 as c20, d11901 as c21 } from '../descriptors/data/576.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9416 as c22, d9417 as c24, d9418 as c27, d9419 as c28, d9420 as c29 } from '../descriptors/data/428.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9408 as c23, d9409 as c25, d9410 as c26 } from '../descriptors/data/427.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11906 as c33, d11907 as c34, d11908 as c35, d11909 as c36, d11911 as c37, d11914 as c39 } from '../descriptors/data/577.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8618 as c40 } from '../descriptors/data/381.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11916 as c41 } from '../descriptors/data/578.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8435 as c42 } from '../descriptors/data/360.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8435 as d8435 } from '../descriptors/data/360.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8435;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["ImageInputFile"]:c0(),["ImageInputSourceURL"]:c1(),["ImageRequest"]:c2(),["InventoryRoutingSourceRequest"]:c3(),["MetadataRequest"]:c4(),["MoneyValue"]:c5(),["OrderLineItemTaxRequest"]:c6(),["SharedCodec222"]:c7(),["SharedCodec223"]:c8(),["SharedCodec3251"]:c9(),["SharedCodec3252"]:c10(),["SharedCodec3253"]:c11(),["SharedCodec3254"]:c12(),["SharedCodec3357"]:c13(),["SharedCodec3358"]:c14(),["SharedCodec3359"]:c15(),["SharedCodec3361"]:c16(),["SharedCodec3363"]:c17(),["SharedCodec3507"]:c18(),["SharedCodec3508"]:c19(),["SharedCodec3509"]:c20(),["SharedCodec3510"]:c21(),["SharedCodec552"]:c22(),["SharedCodec553"]:c23(),["SharedCodec554"]:c24(),["SharedCodec555"]:c25(),["SharedCodec556"]:c26(),["SharedCodec568"]:c27(),["SharedCodec569"]:c28(),["SharedCodec570"]:c29(),["SharedCodec662"]:c30(),["SharedCodec663"]:c31(),["SharedCodec664"]:c32(),["SharedCodec679"]:c33(),["SharedCodec680"]:c34(),["SharedCodec681"]:c35(),["SharedCodec682"]:c36(),["SubscriptionEndAfterCyclesRequest"]:c37(),["SubscriptionIntervalOptionRequest"]:c38(),["SubscriptionPlanChangeOptionRequest"]:c39(),["TextModifierRequest"]:c40(),["UpdateSubscriptionPlanLineItemRequest"]:c41(),["UpdateSubscriptionPlanRequest"]:c42()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateSubscriptionPlanRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
