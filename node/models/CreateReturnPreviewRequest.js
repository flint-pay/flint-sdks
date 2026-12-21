import { d10572 as c0, d10574 as c9, d10576 as c10, d10580 as c15, d10581 as c16, d10583 as c19, d10585 as c20, d10586 as c21, d10587 as c22 } from '../descriptors/data/496.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d428 as c1 } from '../descriptors/data/25.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11525 as c2, d11535 as c31 } from '../descriptors/data/555.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9411 as c3, d9412 as c4, d9413 as c6 } from '../descriptors/data/427.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8560 as c5 } from '../descriptors/data/377.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9414 as c7, d9415 as c8 } from '../descriptors/data/428.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11542 as c11, d11543 as c12, d11545 as c13, d11546 as c23, d11547 as c24, d11548 as c25, d11549 as c26, d11550 as c27, d11551 as c28, d11536 as c32, d11537 as c35, d11539 as c36, d11538 as c37, d11540 as c38, d11541 as c39 } from '../descriptors/data/556.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10590 as c14, d10591 as c17 } from '../descriptors/data/497.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9524 as c18 } from '../descriptors/data/434.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11552 as c29, d11553 as c30, d11554 as c33, d11555 as c34 } from '../descriptors/data/557.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d428 as d428 } from '../descriptors/data/25.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d428;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateReturnEligibilityPreviewRequest"]:c0(),["CreateReturnPreviewRequest"]:c1(),["CreateReturnResolutionPreviewRequest"]:c2(),["LineItemFulfillmentOriginRequestModel"]:c3(),["LineItemFulfillmentRequestModel"]:c4(),["MoneyValue"]:c5(),["OrderDraftLineItemTaxCalculationRequestModel"]:c6(),["OrderDraftTaxComponentRequestModel"]:c7(),["OrderDraftTaxJurisdictionRequestModel"]:c8(),["ReturnEligibilityLineItemRequestModel"]:c9(),["ReturnEligibilitySelectionRequest"]:c10(),["ReturnReplacementLineItemRequest"]:c11(),["ReturnReplacementTaxRequest"]:c12(),["ReturnResolutionAdjustmentRequest"]:c13(),["ReturnResolutionLineItemRequest"]:c14(),["SharedCodec122"]:c15(),["SharedCodec124"]:c16(),["SharedCodec125"]:c17(),["SharedCodec223"]:c18(),["SharedCodec2944"]:c19(),["SharedCodec2946"]:c20(),["SharedCodec2947"]:c21(),["SharedCodec2948"]:c22(),["SharedCodec3055"]:c23(),["SharedCodec3056"]:c24(),["SharedCodec3057"]:c25(),["SharedCodec3058"]:c26(),["SharedCodec3059"]:c27(),["SharedCodec3061"]:c28(),["SharedCodec3062"]:c29(),["SharedCodec3063"]:c30(),["SharedCodec626"]:c31(),["SharedCodec627"]:c32(),["SharedCodec628"]:c33(),["SharedCodec629"]:c34(),["SharedCodec630"]:c35(),["SharedCodec631"]:c36(),["SharedCodec632"]:c37(),["SharedCodec633"]:c38(),["SharedCodec634"]:c39()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateReturnPreviewRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
