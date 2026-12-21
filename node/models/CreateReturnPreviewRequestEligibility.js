import { d10566 as c0, d10568 as c9, d10570 as c10, d10574 as c15, d10577 as c18, d10579 as c19, d10580 as c20, d10581 as c21 } from '../descriptors/data/495.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d429 as c1 } from '../descriptors/data/25.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d11519 as c2 } from '../descriptors/data/554.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d9403 as c3, d9404 as c4, d9405 as c6 } from '../descriptors/data/426.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8552 as c5 } from '../descriptors/data/376.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d9406 as c7, d9407 as c8 } from '../descriptors/data/427.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d11536 as c11, d11537 as c12, d11539 as c13, d11540 as c22, d11541 as c23, d11542 as c24, d11543 as c25, d11544 as c26, d11545 as c27, d11531 as c32, d11533 as c33, d11532 as c34, d11534 as c35, d11535 as c36 } from '../descriptors/data/555.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10584 as c14, d10585 as c16 } from '../descriptors/data/496.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d9516 as c17 } from '../descriptors/data/433.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d11546 as c28, d11547 as c29, d11548 as c30, d11549 as c31 } from '../descriptors/data/556.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d429 as d429 } from '../descriptors/data/25.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d429;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateReturnEligibilityPreviewRequest"]:c0(),["CreateReturnPreviewRequestEligibility"]:c1(),["CreateReturnResolutionPreviewRequest"]:c2(),["LineItemFulfillmentOriginRequestModel"]:c3(),["LineItemFulfillmentRequestModel"]:c4(),["MoneyValue"]:c5(),["OrderDraftLineItemTaxCalculationRequestModel"]:c6(),["OrderDraftTaxComponentRequestModel"]:c7(),["OrderDraftTaxJurisdictionRequestModel"]:c8(),["ReturnEligibilityLineItemRequestModel"]:c9(),["ReturnEligibilitySelectionRequest"]:c10(),["ReturnReplacementLineItemRequest"]:c11(),["ReturnReplacementTaxRequest"]:c12(),["ReturnResolutionAdjustmentRequest"]:c13(),["ReturnResolutionLineItemRequest"]:c14(),["SharedCodec122"]:c15(),["SharedCodec125"]:c16(),["SharedCodec223"]:c17(),["SharedCodec2948"]:c18(),["SharedCodec2950"]:c19(),["SharedCodec2951"]:c20(),["SharedCodec2952"]:c21(),["SharedCodec3059"]:c22(),["SharedCodec3060"]:c23(),["SharedCodec3061"]:c24(),["SharedCodec3062"]:c25(),["SharedCodec3063"]:c26(),["SharedCodec3065"]:c27(),["SharedCodec3066"]:c28(),["SharedCodec3067"]:c29(),["SharedCodec628"]:c30(),["SharedCodec629"]:c31(),["SharedCodec630"]:c32(),["SharedCodec631"]:c33(),["SharedCodec632"]:c34(),["SharedCodec633"]:c35(),["SharedCodec634"]:c36()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateReturnPreviewRequestEligibility(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
