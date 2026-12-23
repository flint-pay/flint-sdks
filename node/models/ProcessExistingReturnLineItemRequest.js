import { d9387 as c0, d9388 as c1, d9389 as c4, d9390 as c5, d9391 as c6 } from '../descriptors/data/425.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8673 as c2 } from '../descriptors/data/385.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8537 as c3 } from '../descriptors/data/375.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9392 as c7 } from '../descriptors/data/426.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11589 as c8 } from '../descriptors/data/556.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11596 as c9, d11597 as c10 } from '../descriptors/data/557.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11598 as c11, d11600 as c12, d11605 as c16, d11606 as c17 } from '../descriptors/data/558.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11511 as c13, d11513 as c14 } from '../descriptors/data/551.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9501 as c15 } from '../descriptors/data/432.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11514 as c18, d11515 as c19, d11516 as c20, d11517 as c21, d11518 as c22, d11519 as c23, d11520 as c24, d11521 as c25, d11522 as c26, d11523 as c27 } from '../descriptors/data/552.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11589 as d11589 } from '../descriptors/data/556.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11589;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["LineItemFulfillmentOriginRequestModel"]:c0(),["LineItemFulfillmentRequestModel"]:c1(),["MetadataRequest"]:c2(),["MoneyValue"]:c3(),["OrderDraftLineItemTaxCalculationRequestModel"]:c4(),["OrderDraftLineItemTaxRequestModel"]:c5(),["OrderDraftTaxComponentRequestModel"]:c6(),["OrderDraftTaxJurisdictionRequestModel"]:c7(),["ProcessExistingReturnLineItemRequest"]:c8(),["ReturnProcessDecision"]:c9(),["ReturnProcessDispositionRequest"]:c10(),["ReturnProcessInspectionRequest"]:c11(),["ReturnProcessResolutionRequest"]:c12(),["ReturnReplacementLineItemRequest"]:c13(),["ReturnResolutionAdjustmentRequest"]:c14(),["SharedCodec221"]:c15(),["SharedCodec2980"]:c16(),["SharedCodec2981"]:c17(),["SharedCodec3052"]:c18(),["SharedCodec3053"]:c19(),["SharedCodec3054"]:c20(),["SharedCodec3055"]:c21(),["SharedCodec3056"]:c22(),["SharedCodec3058"]:c23(),["SharedCodec3059"]:c24(),["SharedCodec3060"]:c25(),["SharedCodec628"]:c26(),["SharedCodec629"]:c27()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeProcessExistingReturnLineItemRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
