import { d461 as c0 } from '../descriptors/data/28.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8707 as c1, d8708 as c2, d8696 as c5 } from '../descriptors/data/387.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8709 as c3 } from '../descriptors/data/388.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9389 as c4, d9386 as c25, d9387 as c26, d9388 as c27 } from '../descriptors/data/426.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8560 as c6 } from '../descriptors/data/377.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8947 as c7 } from '../descriptors/data/402.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9565 as c8 } from '../descriptors/data/436.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9524 as c9 } from '../descriptors/data/434.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11891 as c10, d11892 as c11, d11893 as c12, d11894 as c13, d11890 as c33 } from '../descriptors/data/575.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11895 as c14, d11896 as c15, d11897 as c16 } from '../descriptors/data/576.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9416 as c17, d9417 as c19, d9418 as c22, d9419 as c23, d9420 as c24 } from '../descriptors/data/428.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9408 as c18, d9409 as c20, d9410 as c21 } from '../descriptors/data/427.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11906 as c28, d11907 as c29, d11908 as c30, d11909 as c31, d11911 as c32, d11914 as c34, d11915 as c35 } from '../descriptors/data/577.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8618 as c36 } from '../descriptors/data/381.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d461 as d461 } from '../descriptors/data/28.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d461;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateSubscriptionPlanRequest"]:c0(),["ImageInputFile"]:c1(),["ImageInputSourceURL"]:c2(),["ImageRequest"]:c3(),["InventoryRoutingSourceRequest"]:c4(),["MetadataRequest"]:c5(),["MoneyValue"]:c6(),["OrderLineItemTaxRequest"]:c7(),["SharedCodec222"]:c8(),["SharedCodec223"]:c9(),["SharedCodec3251"]:c10(),["SharedCodec3252"]:c11(),["SharedCodec3253"]:c12(),["SharedCodec3254"]:c13(),["SharedCodec3256"]:c14(),["SharedCodec3257"]:c15(),["SharedCodec3258"]:c16(),["SharedCodec552"]:c17(),["SharedCodec553"]:c18(),["SharedCodec554"]:c19(),["SharedCodec555"]:c20(),["SharedCodec556"]:c21(),["SharedCodec568"]:c22(),["SharedCodec569"]:c23(),["SharedCodec570"]:c24(),["SharedCodec662"]:c25(),["SharedCodec663"]:c26(),["SharedCodec664"]:c27(),["SharedCodec679"]:c28(),["SharedCodec680"]:c29(),["SharedCodec681"]:c30(),["SharedCodec682"]:c31(),["SubscriptionEndAfterCyclesRequest"]:c32(),["SubscriptionIntervalOptionRequest"]:c33(),["SubscriptionPlanChangeOptionRequest"]:c34(),["SubscriptionPlanLineItemRequest"]:c35(),["TextModifierRequest"]:c36()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateSubscriptionPlanRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
