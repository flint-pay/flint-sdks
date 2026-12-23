import { d9387 as c0, d9388 as c1, d9389 as c4, d9390 as c5, d9391 as c6 } from '../descriptors/data/425.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8673 as c2 } from '../descriptors/data/385.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8537 as c3 } from '../descriptors/data/375.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9392 as c7 } from '../descriptors/data/426.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11589 as c8 } from '../descriptors/data/556.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d1769 as c9 } from '../descriptors/data/89.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11596 as c10, d11597 as c11 } from '../descriptors/data/557.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11598 as c12, d11599 as c13, d11600 as c14, d11605 as c22, d11606 as c23 } from '../descriptors/data/558.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11511 as c15, d11513 as c16 } from '../descriptors/data/551.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11445 as c17, d11448 as c19, d11449 as c20, d11450 as c21 } from '../descriptors/data/547.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9501 as c18 } from '../descriptors/data/432.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11514 as c24, d11515 as c25, d11516 as c26, d11517 as c27, d11518 as c28, d11519 as c29, d11520 as c30, d11521 as c31, d11522 as c33, d11523 as c34 } from '../descriptors/data/552.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9872 as c32 } from '../descriptors/data/454.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d1769 as d1769 } from '../descriptors/data/89.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1769;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["LineItemFulfillmentOriginRequestModel"]:c0(),["LineItemFulfillmentRequestModel"]:c1(),["MetadataRequest"]:c2(),["MoneyValue"]:c3(),["OrderDraftLineItemTaxCalculationRequestModel"]:c4(),["OrderDraftLineItemTaxRequestModel"]:c5(),["OrderDraftTaxComponentRequestModel"]:c6(),["OrderDraftTaxJurisdictionRequestModel"]:c7(),["ProcessExistingReturnLineItemRequest"]:c8(),["ProcessExistingReturnRequest"]:c9(),["ReturnProcessDecision"]:c10(),["ReturnProcessDispositionRequest"]:c11(),["ReturnProcessInspectionRequest"]:c12(),["ReturnProcessReceiptRequest"]:c13(),["ReturnProcessResolutionRequest"]:c14(),["ReturnReplacementLineItemRequest"]:c15(),["ReturnResolutionAdjustmentRequest"]:c16(),["ReturnSourceSystemRequest"]:c17(),["SharedCodec221"]:c18(),["SharedCodec2954"]:c19(),["SharedCodec2955"]:c20(),["SharedCodec2956"]:c21(),["SharedCodec2980"]:c22(),["SharedCodec2981"]:c23(),["SharedCodec3052"]:c24(),["SharedCodec3053"]:c25(),["SharedCodec3054"]:c26(),["SharedCodec3055"]:c27(),["SharedCodec3056"]:c28(),["SharedCodec3058"]:c29(),["SharedCodec3059"]:c30(),["SharedCodec3060"]:c31(),["SharedCodec513"]:c32(),["SharedCodec628"]:c33(),["SharedCodec629"]:c34()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeProcessExistingReturnRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
