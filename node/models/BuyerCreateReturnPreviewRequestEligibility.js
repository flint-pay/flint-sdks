import { d66 as c0 } from '../descriptors/data/3.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10279 as c1 } from '../descriptors/data/474.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10322 as c2 } from '../descriptors/data/479.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10553 as c3, d10555 as c4, d10557 as c5, d10560 as c7, d10563 as c13 } from '../descriptors/data/493.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10568 as c6, d10569 as c8, d10565 as c14, d10566 as c15, d10567 as c16 } from '../descriptors/data/494.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10356 as c9, d10357 as c10, d10358 as c11, d10359 as c12 } from '../descriptors/data/482.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d66 as d66 } from '../descriptors/data/3.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d66;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["BuyerCreateReturnPreviewRequestEligibility"]:c0(),["BuyerCreateReturnResolutionPreviewRequest"]:c1(),["BuyerReturnReplacementLineItemRequest"]:c2(),["CreateReturnEligibilityPreviewRequest"]:c3(),["ReturnEligibilityLineItemRequestModel"]:c4(),["ReturnEligibilitySelectionRequest"]:c5(),["ReturnResolutionLineItemRequest"]:c6(),["SharedCodec119"]:c7(),["SharedCodec122"]:c8(),["SharedCodec194"]:c9(),["SharedCodec195"]:c10(),["SharedCodec196"]:c11(),["SharedCodec197"]:c12(),["SharedCodec2943"]:c13(),["SharedCodec2945"]:c14(),["SharedCodec2946"]:c15(),["SharedCodec2947"]:c16()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeBuyerCreateReturnPreviewRequestEligibility(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
