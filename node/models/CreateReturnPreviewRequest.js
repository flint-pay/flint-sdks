import { d10566 as c0, d10568 as c9, d10570 as c10, d10574 as c15, d10575 as c16, d10577 as c19, d10579 as c20, d10580 as c21, d10581 as c22 } from '../descriptors/data/495.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d428 as c1 } from '../descriptors/data/25.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d11519 as c2, d11529 as c31 } from '../descriptors/data/554.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d9405 as c3, d9406 as c4, d9407 as c6 } from '../descriptors/data/426.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8554 as c5 } from '../descriptors/data/376.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d9408 as c7, d9409 as c8 } from '../descriptors/data/427.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d11536 as c11, d11537 as c12, d11539 as c13, d11540 as c23, d11541 as c24, d11542 as c25, d11543 as c26, d11544 as c27, d11545 as c28, d11530 as c32, d11531 as c35, d11533 as c36, d11532 as c37, d11534 as c38, d11535 as c39 } from '../descriptors/data/555.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d10584 as c14, d10585 as c17 } from '../descriptors/data/496.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d9518 as c18 } from '../descriptors/data/433.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d11546 as c29, d11547 as c30, d11548 as c33, d11549 as c34 } from '../descriptors/data/556.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d428 as d428 } from '../descriptors/data/25.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d428;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateReturnEligibilityPreviewRequest"]:c0(),["CreateReturnPreviewRequest"]:c1(),["CreateReturnResolutionPreviewRequest"]:c2(),["LineItemFulfillmentOriginRequestModel"]:c3(),["LineItemFulfillmentRequestModel"]:c4(),["MoneyValue"]:c5(),["OrderDraftLineItemTaxCalculationRequestModel"]:c6(),["OrderDraftTaxComponentRequestModel"]:c7(),["OrderDraftTaxJurisdictionRequestModel"]:c8(),["ReturnEligibilityLineItemRequestModel"]:c9(),["ReturnEligibilitySelectionRequest"]:c10(),["ReturnReplacementLineItemRequest"]:c11(),["ReturnReplacementTaxRequest"]:c12(),["ReturnResolutionAdjustmentRequest"]:c13(),["ReturnResolutionLineItemRequest"]:c14(),["SharedCodec122"]:c15(),["SharedCodec124"]:c16(),["SharedCodec125"]:c17(),["SharedCodec223"]:c18(),["SharedCodec2944"]:c19(),["SharedCodec2946"]:c20(),["SharedCodec2947"]:c21(),["SharedCodec2948"]:c22(),["SharedCodec3055"]:c23(),["SharedCodec3056"]:c24(),["SharedCodec3057"]:c25(),["SharedCodec3058"]:c26(),["SharedCodec3059"]:c27(),["SharedCodec3061"]:c28(),["SharedCodec3062"]:c29(),["SharedCodec3063"]:c30(),["SharedCodec626"]:c31(),["SharedCodec627"]:c32(),["SharedCodec628"]:c33(),["SharedCodec629"]:c34(),["SharedCodec630"]:c35(),["SharedCodec631"]:c36(),["SharedCodec632"]:c37(),["SharedCodec633"]:c38(),["SharedCodec634"]:c39()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateReturnPreviewRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
