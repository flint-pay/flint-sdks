import { d10553 as c0, d10555 as c10, d10557 as c11, d10560 as c15, d10563 as c18 } from '../descriptors/data/493.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d427 as c1 } from '../descriptors/data/25.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11494 as c2 } from '../descriptors/data/550.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9387 as c3, d9388 as c4, d9389 as c6, d9390 as c7, d9391 as c8 } from '../descriptors/data/425.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8537 as c5 } from '../descriptors/data/375.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9392 as c9 } from '../descriptors/data/426.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11511 as c12, d11513 as c13, d11506 as c32, d11508 as c33, d11507 as c34, d11509 as c35, d11510 as c36 } from '../descriptors/data/551.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10568 as c14, d10569 as c16, d10565 as c19, d10566 as c20, d10567 as c21 } from '../descriptors/data/494.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9501 as c17 } from '../descriptors/data/432.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11514 as c22, d11515 as c23, d11516 as c24, d11517 as c25, d11518 as c26, d11519 as c27, d11520 as c28, d11521 as c29, d11522 as c30, d11523 as c31 } from '../descriptors/data/552.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d427 as d427 } from '../descriptors/data/25.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d427;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateReturnEligibilityPreviewRequest"]:c0(),["CreateReturnPreviewRequestEligibility"]:c1(),["CreateReturnResolutionPreviewRequest"]:c2(),["LineItemFulfillmentOriginRequestModel"]:c3(),["LineItemFulfillmentRequestModel"]:c4(),["MoneyValue"]:c5(),["OrderDraftLineItemTaxCalculationRequestModel"]:c6(),["OrderDraftLineItemTaxRequestModel"]:c7(),["OrderDraftTaxComponentRequestModel"]:c8(),["OrderDraftTaxJurisdictionRequestModel"]:c9(),["ReturnEligibilityLineItemRequestModel"]:c10(),["ReturnEligibilitySelectionRequest"]:c11(),["ReturnReplacementLineItemRequest"]:c12(),["ReturnResolutionAdjustmentRequest"]:c13(),["ReturnResolutionLineItemRequest"]:c14(),["SharedCodec119"]:c15(),["SharedCodec122"]:c16(),["SharedCodec221"]:c17(),["SharedCodec2943"]:c18(),["SharedCodec2945"]:c19(),["SharedCodec2946"]:c20(),["SharedCodec2947"]:c21(),["SharedCodec3052"]:c22(),["SharedCodec3053"]:c23(),["SharedCodec3054"]:c24(),["SharedCodec3055"]:c25(),["SharedCodec3056"]:c26(),["SharedCodec3058"]:c27(),["SharedCodec3059"]:c28(),["SharedCodec3060"]:c29(),["SharedCodec628"]:c30(),["SharedCodec629"]:c31(),["SharedCodec630"]:c32(),["SharedCodec631"]:c33(),["SharedCodec632"]:c34(),["SharedCodec633"]:c35(),["SharedCodec634"]:c36()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateReturnPreviewRequestEligibility(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
