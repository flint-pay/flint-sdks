import { d9411 as c0, d9412 as c1, d9413 as c4 } from '../descriptors/data/427.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8696 as c2 } from '../descriptors/data/387.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8560 as c3 } from '../descriptors/data/377.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9414 as c5, d9415 as c6 } from '../descriptors/data/428.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11621 as c7 } from '../descriptors/data/561.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11628 as c8, d11629 as c9, d11630 as c10, d11632 as c11 } from '../descriptors/data/562.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11542 as c12, d11543 as c13, d11545 as c14, d11546 as c18, d11547 as c19, d11548 as c20, d11549 as c21, d11550 as c22, d11551 as c23 } from '../descriptors/data/556.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9524 as c15 } from '../descriptors/data/434.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11637 as c16, d11638 as c17 } from '../descriptors/data/563.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11552 as c24, d11553 as c25, d11554 as c26, d11555 as c27 } from '../descriptors/data/557.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11621 as d11621 } from '../descriptors/data/561.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11621;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["LineItemFulfillmentOriginRequestModel"]:c0(),["LineItemFulfillmentRequestModel"]:c1(),["MetadataRequest"]:c2(),["MoneyValue"]:c3(),["OrderDraftLineItemTaxCalculationRequestModel"]:c4(),["OrderDraftTaxComponentRequestModel"]:c5(),["OrderDraftTaxJurisdictionRequestModel"]:c6(),["ProcessExistingReturnLineItemRequest"]:c7(),["ReturnProcessDecision"]:c8(),["ReturnProcessDispositionRequest"]:c9(),["ReturnProcessInspectionRequest"]:c10(),["ReturnProcessResolutionRequest"]:c11(),["ReturnReplacementLineItemRequest"]:c12(),["ReturnReplacementTaxRequest"]:c13(),["ReturnResolutionAdjustmentRequest"]:c14(),["SharedCodec223"]:c15(),["SharedCodec2981"]:c16(),["SharedCodec2982"]:c17(),["SharedCodec3055"]:c18(),["SharedCodec3056"]:c19(),["SharedCodec3057"]:c20(),["SharedCodec3058"]:c21(),["SharedCodec3059"]:c22(),["SharedCodec3061"]:c23(),["SharedCodec3062"]:c24(),["SharedCodec3063"]:c25(),["SharedCodec628"]:c26(),["SharedCodec629"]:c27()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeProcessExistingReturnLineItemRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
