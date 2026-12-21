import { d439 as c0 } from '../descriptors/data/26.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d9403 as c1, d9404 as c2, d9405 as c5 } from '../descriptors/data/426.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8688 as c3 } from '../descriptors/data/386.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8552 as c4 } from '../descriptors/data/376.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d9406 as c6, d9407 as c7 } from '../descriptors/data/427.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d11534 as c8, d11535 as c9, d11537 as c10, d11538 as c14, d11539 as c15, d11540 as c16, d11541 as c17, d11542 as c18, d11543 as c19, d11531 as c24, d11532 as c25, d11533 as c26 } from '../descriptors/data/555.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d10583 as c11, d10584 as c12 } from '../descriptors/data/496.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d9516 as c13 } from '../descriptors/data/433.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d11544 as c20, d11545 as c21, d11546 as c22, d11547 as c23 } from '../descriptors/data/556.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d11605 as c27, d11606 as c28 } from '../descriptors/data/559.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d439 as d439 } from '../descriptors/data/26.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d439;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateReturnResolutionRequest"]:c0(),["LineItemFulfillmentOriginRequestModel"]:c1(),["LineItemFulfillmentRequestModel"]:c2(),["MetadataRequest"]:c3(),["MoneyValue"]:c4(),["OrderDraftLineItemTaxCalculationRequestModel"]:c5(),["OrderDraftTaxComponentRequestModel"]:c6(),["OrderDraftTaxJurisdictionRequestModel"]:c7(),["ReturnReplacementLineItemRequest"]:c8(),["ReturnReplacementTaxRequest"]:c9(),["ReturnResolutionAdjustmentRequest"]:c10(),["ReturnResolutionLineItemRequest"]:c11(),["SharedCodec125"]:c12(),["SharedCodec223"]:c13(),["SharedCodec3057"]:c14(),["SharedCodec3058"]:c15(),["SharedCodec3059"]:c16(),["SharedCodec3060"]:c17(),["SharedCodec3061"]:c18(),["SharedCodec3063"]:c19(),["SharedCodec3064"]:c20(),["SharedCodec3065"]:c21(),["SharedCodec628"]:c22(),["SharedCodec629"]:c23(),["SharedCodec631"]:c24(),["SharedCodec633"]:c25(),["SharedCodec634"]:c26(),["SharedCodec635"]:c27(),["SharedCodec636"]:c28()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateReturnResolutionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
