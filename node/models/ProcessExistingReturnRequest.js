import { d9411 as c0, d9412 as c1, d9413 as c4 } from '../descriptors/data/427.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8696 as c2 } from '../descriptors/data/387.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8560 as c3 } from '../descriptors/data/377.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9414 as c5, d9415 as c6 } from '../descriptors/data/428.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11621 as c7 } from '../descriptors/data/561.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d1772 as c8 } from '../descriptors/data/89.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11628 as c9, d11629 as c10, d11630 as c11, d11631 as c12, d11632 as c13 } from '../descriptors/data/562.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11542 as c14, d11543 as c15, d11545 as c16, d11546 as c24, d11547 as c25, d11548 as c26, d11549 as c27, d11550 as c28, d11551 as c29 } from '../descriptors/data/556.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11476 as c17, d11479 as c19, d11480 as c20, d11481 as c21 } from '../descriptors/data/552.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9524 as c18 } from '../descriptors/data/434.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11637 as c22, d11638 as c23 } from '../descriptors/data/563.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11552 as c30, d11553 as c31, d11554 as c33, d11555 as c34 } from '../descriptors/data/557.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9902 as c32 } from '../descriptors/data/457.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d1772 as d1772 } from '../descriptors/data/89.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1772;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["LineItemFulfillmentOriginRequestModel"]:c0(),["LineItemFulfillmentRequestModel"]:c1(),["MetadataRequest"]:c2(),["MoneyValue"]:c3(),["OrderDraftLineItemTaxCalculationRequestModel"]:c4(),["OrderDraftTaxComponentRequestModel"]:c5(),["OrderDraftTaxJurisdictionRequestModel"]:c6(),["ProcessExistingReturnLineItemRequest"]:c7(),["ProcessExistingReturnRequest"]:c8(),["ReturnProcessDecision"]:c9(),["ReturnProcessDispositionRequest"]:c10(),["ReturnProcessInspectionRequest"]:c11(),["ReturnProcessReceiptRequest"]:c12(),["ReturnProcessResolutionRequest"]:c13(),["ReturnReplacementLineItemRequest"]:c14(),["ReturnReplacementTaxRequest"]:c15(),["ReturnResolutionAdjustmentRequest"]:c16(),["ReturnSourceSystemRequest"]:c17(),["SharedCodec223"]:c18(),["SharedCodec2955"]:c19(),["SharedCodec2956"]:c20(),["SharedCodec2957"]:c21(),["SharedCodec2981"]:c22(),["SharedCodec2982"]:c23(),["SharedCodec3055"]:c24(),["SharedCodec3056"]:c25(),["SharedCodec3057"]:c26(),["SharedCodec3058"]:c27(),["SharedCodec3059"]:c28(),["SharedCodec3061"]:c29(),["SharedCodec3062"]:c30(),["SharedCodec3063"]:c31(),["SharedCodec513"]:c32(),["SharedCodec628"]:c33(),["SharedCodec629"]:c34()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeProcessExistingReturnRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
