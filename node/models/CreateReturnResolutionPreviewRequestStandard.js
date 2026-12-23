import { d436 as c0 } from '../descriptors/data/26.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9387 as c1, d9388 as c2, d9389 as c4, d9390 as c5, d9391 as c6 } from '../descriptors/data/425.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8537 as c3 } from '../descriptors/data/375.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9392 as c7 } from '../descriptors/data/426.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11511 as c8, d11513 as c9, d11508 as c23 } from '../descriptors/data/551.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10568 as c10, d10569 as c11 } from '../descriptors/data/494.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9501 as c12 } from '../descriptors/data/432.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11514 as c13, d11515 as c14, d11516 as c15, d11517 as c16, d11518 as c17, d11519 as c18, d11520 as c19, d11521 as c20, d11522 as c21, d11523 as c22 } from '../descriptors/data/552.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d436 as d436 } from '../descriptors/data/26.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d436;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateReturnResolutionPreviewRequestStandard"]:c0(),["LineItemFulfillmentOriginRequestModel"]:c1(),["LineItemFulfillmentRequestModel"]:c2(),["MoneyValue"]:c3(),["OrderDraftLineItemTaxCalculationRequestModel"]:c4(),["OrderDraftLineItemTaxRequestModel"]:c5(),["OrderDraftTaxComponentRequestModel"]:c6(),["OrderDraftTaxJurisdictionRequestModel"]:c7(),["ReturnReplacementLineItemRequest"]:c8(),["ReturnResolutionAdjustmentRequest"]:c9(),["ReturnResolutionLineItemRequest"]:c10(),["SharedCodec122"]:c11(),["SharedCodec221"]:c12(),["SharedCodec3052"]:c13(),["SharedCodec3053"]:c14(),["SharedCodec3054"]:c15(),["SharedCodec3055"]:c16(),["SharedCodec3056"]:c17(),["SharedCodec3058"]:c18(),["SharedCodec3059"]:c19(),["SharedCodec3060"]:c20(),["SharedCodec628"]:c21(),["SharedCodec629"]:c22(),["SharedCodec631"]:c23()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateReturnResolutionPreviewRequestStandard(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
