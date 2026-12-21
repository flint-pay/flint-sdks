import { d9403 as c0, d9404 as c1, d9405 as c4 } from '../descriptors/data/426.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8688 as c2 } from '../descriptors/data/386.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8552 as c3 } from '../descriptors/data/376.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d9406 as c5, d9407 as c6 } from '../descriptors/data/427.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d11613 as c7 } from '../descriptors/data/560.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d1773 as c8 } from '../descriptors/data/89.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d11620 as c9, d11621 as c10, d11622 as c11, d11623 as c12, d11624 as c13 } from '../descriptors/data/561.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d11534 as c14, d11535 as c15, d11537 as c16, d11538 as c24, d11539 as c25, d11540 as c26, d11541 as c27, d11542 as c28, d11543 as c29 } from '../descriptors/data/555.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d11468 as c17, d11471 as c19, d11472 as c20, d11473 as c21 } from '../descriptors/data/551.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d9516 as c18 } from '../descriptors/data/433.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d11629 as c22, d11630 as c23 } from '../descriptors/data/562.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d11544 as c30, d11545 as c31, d11546 as c33, d11547 as c34 } from '../descriptors/data/556.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d9895 as c32 } from '../descriptors/data/456.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d1773 as d1773 } from '../descriptors/data/89.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1773;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["LineItemFulfillmentOriginRequestModel"]:c0(),["LineItemFulfillmentRequestModel"]:c1(),["MetadataRequest"]:c2(),["MoneyValue"]:c3(),["OrderDraftLineItemTaxCalculationRequestModel"]:c4(),["OrderDraftTaxComponentRequestModel"]:c5(),["OrderDraftTaxJurisdictionRequestModel"]:c6(),["ProcessExistingReturnLineItemRequest"]:c7(),["ProcessExistingReturnRequest"]:c8(),["ReturnProcessDecision"]:c9(),["ReturnProcessDispositionRequest"]:c10(),["ReturnProcessInspectionRequest"]:c11(),["ReturnProcessReceiptRequest"]:c12(),["ReturnProcessResolutionRequest"]:c13(),["ReturnReplacementLineItemRequest"]:c14(),["ReturnReplacementTaxRequest"]:c15(),["ReturnResolutionAdjustmentRequest"]:c16(),["ReturnSourceSystemRequest"]:c17(),["SharedCodec223"]:c18(),["SharedCodec2957"]:c19(),["SharedCodec2958"]:c20(),["SharedCodec2959"]:c21(),["SharedCodec2983"]:c22(),["SharedCodec2984"]:c23(),["SharedCodec3057"]:c24(),["SharedCodec3058"]:c25(),["SharedCodec3059"]:c26(),["SharedCodec3060"]:c27(),["SharedCodec3061"]:c28(),["SharedCodec3063"]:c29(),["SharedCodec3064"]:c30(),["SharedCodec3065"]:c31(),["SharedCodec513"]:c32(),["SharedCodec628"]:c33(),["SharedCodec629"]:c34()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeProcessExistingReturnRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
