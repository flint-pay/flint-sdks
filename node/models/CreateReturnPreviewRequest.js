import { d10553 as c0, d10555 as c10, d10557 as c11, d10560 as c15, d10561 as c16, d10563 as c19 } from '../descriptors/data/493.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d426 as c1 } from '../descriptors/data/25.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11494 as c2 } from '../descriptors/data/550.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9387 as c3, d9388 as c4, d9389 as c6, d9390 as c7, d9391 as c8 } from '../descriptors/data/425.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8537 as c5 } from '../descriptors/data/375.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9392 as c9 } from '../descriptors/data/426.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11511 as c12, d11513 as c13, d11504 as c31, d11505 as c32, d11506 as c35, d11508 as c36, d11507 as c37, d11509 as c38, d11510 as c39 } from '../descriptors/data/551.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10568 as c14, d10569 as c17, d10565 as c20, d10566 as c21, d10567 as c22 } from '../descriptors/data/494.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9501 as c18 } from '../descriptors/data/432.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11514 as c23, d11515 as c24, d11516 as c25, d11517 as c26, d11518 as c27, d11519 as c28, d11520 as c29, d11521 as c30, d11522 as c33, d11523 as c34 } from '../descriptors/data/552.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d426 as d426 } from '../descriptors/data/25.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d426;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateReturnEligibilityPreviewRequest"]:c0(),["CreateReturnPreviewRequest"]:c1(),["CreateReturnResolutionPreviewRequest"]:c2(),["LineItemFulfillmentOriginRequestModel"]:c3(),["LineItemFulfillmentRequestModel"]:c4(),["MoneyValue"]:c5(),["OrderDraftLineItemTaxCalculationRequestModel"]:c6(),["OrderDraftLineItemTaxRequestModel"]:c7(),["OrderDraftTaxComponentRequestModel"]:c8(),["OrderDraftTaxJurisdictionRequestModel"]:c9(),["ReturnEligibilityLineItemRequestModel"]:c10(),["ReturnEligibilitySelectionRequest"]:c11(),["ReturnReplacementLineItemRequest"]:c12(),["ReturnResolutionAdjustmentRequest"]:c13(),["ReturnResolutionLineItemRequest"]:c14(),["SharedCodec119"]:c15(),["SharedCodec121"]:c16(),["SharedCodec122"]:c17(),["SharedCodec221"]:c18(),["SharedCodec2943"]:c19(),["SharedCodec2945"]:c20(),["SharedCodec2946"]:c21(),["SharedCodec2947"]:c22(),["SharedCodec3052"]:c23(),["SharedCodec3053"]:c24(),["SharedCodec3054"]:c25(),["SharedCodec3055"]:c26(),["SharedCodec3056"]:c27(),["SharedCodec3058"]:c28(),["SharedCodec3059"]:c29(),["SharedCodec3060"]:c30(),["SharedCodec626"]:c31(),["SharedCodec627"]:c32(),["SharedCodec628"]:c33(),["SharedCodec629"]:c34(),["SharedCodec630"]:c35(),["SharedCodec631"]:c36(),["SharedCodec632"]:c37(),["SharedCodec633"]:c38(),["SharedCodec634"]:c39()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateReturnPreviewRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
