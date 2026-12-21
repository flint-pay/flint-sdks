import { d9403 as c0, d9404 as c1, d9405 as c4 } from '../descriptors/data/426.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8688 as c2 } from '../descriptors/data/386.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8552 as c3 } from '../descriptors/data/376.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d9406 as c5, d9407 as c6 } from '../descriptors/data/427.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d11615 as c7 } from '../descriptors/data/560.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d1773 as c8 } from '../descriptors/data/89.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d11622 as c9, d11623 as c10, d11624 as c11, d11625 as c12, d11626 as c13 } from '../descriptors/data/561.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d11536 as c14, d11537 as c15, d11539 as c16, d11540 as c24, d11541 as c25, d11542 as c26, d11543 as c27, d11544 as c28, d11545 as c29 } from '../descriptors/data/555.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d11470 as c17, d11473 as c19, d11474 as c20, d11475 as c21 } from '../descriptors/data/551.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d9516 as c18 } from '../descriptors/data/433.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d11631 as c22, d11632 as c23 } from '../descriptors/data/562.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d11546 as c30, d11547 as c31, d11548 as c33, d11549 as c34 } from '../descriptors/data/556.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d9896 as c32 } from '../descriptors/data/456.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d1773 as d1773 } from '../descriptors/data/89.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1773;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["LineItemFulfillmentOriginRequestModel"]:c0(),["LineItemFulfillmentRequestModel"]:c1(),["MetadataRequest"]:c2(),["MoneyValue"]:c3(),["OrderDraftLineItemTaxCalculationRequestModel"]:c4(),["OrderDraftTaxComponentRequestModel"]:c5(),["OrderDraftTaxJurisdictionRequestModel"]:c6(),["ProcessExistingReturnLineItemRequest"]:c7(),["ProcessExistingReturnRequest"]:c8(),["ReturnProcessDecision"]:c9(),["ReturnProcessDispositionRequest"]:c10(),["ReturnProcessInspectionRequest"]:c11(),["ReturnProcessReceiptRequest"]:c12(),["ReturnProcessResolutionRequest"]:c13(),["ReturnReplacementLineItemRequest"]:c14(),["ReturnReplacementTaxRequest"]:c15(),["ReturnResolutionAdjustmentRequest"]:c16(),["ReturnSourceSystemRequest"]:c17(),["SharedCodec223"]:c18(),["SharedCodec2959"]:c19(),["SharedCodec2960"]:c20(),["SharedCodec2961"]:c21(),["SharedCodec2985"]:c22(),["SharedCodec2986"]:c23(),["SharedCodec3059"]:c24(),["SharedCodec3060"]:c25(),["SharedCodec3061"]:c26(),["SharedCodec3062"]:c27(),["SharedCodec3063"]:c28(),["SharedCodec3065"]:c29(),["SharedCodec3066"]:c30(),["SharedCodec3067"]:c31(),["SharedCodec513"]:c32(),["SharedCodec628"]:c33(),["SharedCodec629"]:c34()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeProcessExistingReturnRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
