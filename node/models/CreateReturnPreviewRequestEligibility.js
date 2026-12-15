import { d10531 as c0, d10533 as c9, d10535 as c10, d10539 as c15, d10542 as c18, d10544 as c19, d10545 as c20, d10546 as c21 } from '../descriptors/data/494.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d421 as c1 } from '../descriptors/data/25.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11480 as c2 } from '../descriptors/data/552.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9374 as c3, d9375 as c4, d9376 as c6 } from '../descriptors/data/425.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8530 as c5 } from '../descriptors/data/375.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9377 as c7, d9378 as c8 } from '../descriptors/data/426.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11497 as c11, d11498 as c12, d11500 as c13, d11501 as c22, d11502 as c23, d11503 as c24, d11504 as c25, d11505 as c26, d11506 as c27, d11492 as c32, d11494 as c33, d11493 as c34, d11495 as c35, d11496 as c36 } from '../descriptors/data/553.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10551 as c14, d10552 as c16 } from '../descriptors/data/495.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9487 as c17 } from '../descriptors/data/432.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11507 as c28, d11508 as c29, d11509 as c30, d11510 as c31 } from '../descriptors/data/554.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d421 as d421 } from '../descriptors/data/25.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d421;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateReturnEligibilityPreviewRequest"]:c0(),["CreateReturnPreviewRequestEligibility"]:c1(),["CreateReturnResolutionPreviewRequest"]:c2(),["LineItemFulfillmentOriginRequestModel"]:c3(),["LineItemFulfillmentRequestModel"]:c4(),["MoneyValue"]:c5(),["OrderDraftLineItemTaxCalculationRequestModel"]:c6(),["OrderDraftTaxComponentRequestModel"]:c7(),["OrderDraftTaxJurisdictionRequestModel"]:c8(),["ReturnEligibilityLineItemRequestModel"]:c9(),["ReturnEligibilitySelectionRequest"]:c10(),["ReturnReplacementLineItemRequest"]:c11(),["ReturnReplacementTaxRequest"]:c12(),["ReturnResolutionAdjustmentRequest"]:c13(),["ReturnResolutionLineItemRequest"]:c14(),["SharedCodec101"]:c15(),["SharedCodec104"]:c16(),["SharedCodec203"]:c17(),["SharedCodec2910"]:c18(),["SharedCodec2912"]:c19(),["SharedCodec2913"]:c20(),["SharedCodec2914"]:c21(),["SharedCodec3023"]:c22(),["SharedCodec3024"]:c23(),["SharedCodec3025"]:c24(),["SharedCodec3026"]:c25(),["SharedCodec3027"]:c26(),["SharedCodec3029"]:c27(),["SharedCodec3030"]:c28(),["SharedCodec3031"]:c29(),["SharedCodec610"]:c30(),["SharedCodec611"]:c31(),["SharedCodec612"]:c32(),["SharedCodec613"]:c33(),["SharedCodec614"]:c34(),["SharedCodec615"]:c35(),["SharedCodec616"]:c36()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateReturnPreviewRequestEligibility(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
