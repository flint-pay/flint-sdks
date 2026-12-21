import { d10565 as c0, d10567 as c9, d10569 as c10, d10573 as c15, d10574 as c16, d10576 as c19, d10578 as c20, d10579 as c21, d10580 as c22 } from '../descriptors/data/495.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d428 as c1 } from '../descriptors/data/25.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d11517 as c2, d11527 as c31 } from '../descriptors/data/554.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d9403 as c3, d9404 as c4, d9405 as c6 } from '../descriptors/data/426.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8552 as c5 } from '../descriptors/data/376.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d9406 as c7, d9407 as c8 } from '../descriptors/data/427.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d11534 as c11, d11535 as c12, d11537 as c13, d11538 as c23, d11539 as c24, d11540 as c25, d11541 as c26, d11542 as c27, d11543 as c28, d11528 as c32, d11529 as c35, d11531 as c36, d11530 as c37, d11532 as c38, d11533 as c39 } from '../descriptors/data/555.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d10583 as c14, d10584 as c17 } from '../descriptors/data/496.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d9516 as c18 } from '../descriptors/data/433.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d11544 as c29, d11545 as c30, d11546 as c33, d11547 as c34 } from '../descriptors/data/556.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d428 as d428 } from '../descriptors/data/25.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d428;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateReturnEligibilityPreviewRequest"]:c0(),["CreateReturnPreviewRequest"]:c1(),["CreateReturnResolutionPreviewRequest"]:c2(),["LineItemFulfillmentOriginRequestModel"]:c3(),["LineItemFulfillmentRequestModel"]:c4(),["MoneyValue"]:c5(),["OrderDraftLineItemTaxCalculationRequestModel"]:c6(),["OrderDraftTaxComponentRequestModel"]:c7(),["OrderDraftTaxJurisdictionRequestModel"]:c8(),["ReturnEligibilityLineItemRequestModel"]:c9(),["ReturnEligibilitySelectionRequest"]:c10(),["ReturnReplacementLineItemRequest"]:c11(),["ReturnReplacementTaxRequest"]:c12(),["ReturnResolutionAdjustmentRequest"]:c13(),["ReturnResolutionLineItemRequest"]:c14(),["SharedCodec122"]:c15(),["SharedCodec124"]:c16(),["SharedCodec125"]:c17(),["SharedCodec223"]:c18(),["SharedCodec2946"]:c19(),["SharedCodec2948"]:c20(),["SharedCodec2949"]:c21(),["SharedCodec2950"]:c22(),["SharedCodec3057"]:c23(),["SharedCodec3058"]:c24(),["SharedCodec3059"]:c25(),["SharedCodec3060"]:c26(),["SharedCodec3061"]:c27(),["SharedCodec3063"]:c28(),["SharedCodec3064"]:c29(),["SharedCodec3065"]:c30(),["SharedCodec626"]:c31(),["SharedCodec627"]:c32(),["SharedCodec628"]:c33(),["SharedCodec629"]:c34(),["SharedCodec630"]:c35(),["SharedCodec631"]:c36(),["SharedCodec632"]:c37(),["SharedCodec633"]:c38(),["SharedCodec634"]:c39()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateReturnPreviewRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
