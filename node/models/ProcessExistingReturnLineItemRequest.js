import { d9405 as c0, d9406 as c1, d9407 as c4 } from '../descriptors/data/426.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8690 as c2 } from '../descriptors/data/386.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8554 as c3 } from '../descriptors/data/376.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d9408 as c5, d9409 as c6 } from '../descriptors/data/427.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d11615 as c7 } from '../descriptors/data/560.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d11622 as c8, d11623 as c9, d11624 as c10, d11626 as c11 } from '../descriptors/data/561.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d11536 as c12, d11537 as c13, d11539 as c14, d11540 as c18, d11541 as c19, d11542 as c20, d11543 as c21, d11544 as c22, d11545 as c23 } from '../descriptors/data/555.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d9518 as c15 } from '../descriptors/data/433.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d11631 as c16, d11632 as c17 } from '../descriptors/data/562.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d11546 as c24, d11547 as c25, d11548 as c26, d11549 as c27 } from '../descriptors/data/556.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d11615 as d11615 } from '../descriptors/data/560.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11615;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["LineItemFulfillmentOriginRequestModel"]:c0(),["LineItemFulfillmentRequestModel"]:c1(),["MetadataRequest"]:c2(),["MoneyValue"]:c3(),["OrderDraftLineItemTaxCalculationRequestModel"]:c4(),["OrderDraftTaxComponentRequestModel"]:c5(),["OrderDraftTaxJurisdictionRequestModel"]:c6(),["ProcessExistingReturnLineItemRequest"]:c7(),["ReturnProcessDecision"]:c8(),["ReturnProcessDispositionRequest"]:c9(),["ReturnProcessInspectionRequest"]:c10(),["ReturnProcessResolutionRequest"]:c11(),["ReturnReplacementLineItemRequest"]:c12(),["ReturnReplacementTaxRequest"]:c13(),["ReturnResolutionAdjustmentRequest"]:c14(),["SharedCodec223"]:c15(),["SharedCodec2981"]:c16(),["SharedCodec2982"]:c17(),["SharedCodec3055"]:c18(),["SharedCodec3056"]:c19(),["SharedCodec3057"]:c20(),["SharedCodec3058"]:c21(),["SharedCodec3059"]:c22(),["SharedCodec3061"]:c23(),["SharedCodec3062"]:c24(),["SharedCodec3063"]:c25(),["SharedCodec628"]:c26(),["SharedCodec629"]:c27()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeProcessExistingReturnLineItemRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
