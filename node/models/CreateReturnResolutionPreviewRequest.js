import { d11480 as c0 } from '../descriptors/data/552.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9374 as c1, d9375 as c2, d9376 as c4 } from '../descriptors/data/425.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8530 as c3 } from '../descriptors/data/375.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9377 as c5, d9378 as c6 } from '../descriptors/data/426.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11497 as c7, d11498 as c8, d11500 as c9, d11501 as c13, d11502 as c14, d11503 as c15, d11504 as c16, d11505 as c17, d11506 as c18, d11492 as c23, d11494 as c24, d11493 as c25, d11495 as c26, d11496 as c27 } from '../descriptors/data/553.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10551 as c10, d10552 as c11 } from '../descriptors/data/495.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9487 as c12 } from '../descriptors/data/432.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11507 as c19, d11508 as c20, d11509 as c21, d11510 as c22 } from '../descriptors/data/554.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11480 as d11480 } from '../descriptors/data/552.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11480;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateReturnResolutionPreviewRequest"]:c0(),["LineItemFulfillmentOriginRequestModel"]:c1(),["LineItemFulfillmentRequestModel"]:c2(),["MoneyValue"]:c3(),["OrderDraftLineItemTaxCalculationRequestModel"]:c4(),["OrderDraftTaxComponentRequestModel"]:c5(),["OrderDraftTaxJurisdictionRequestModel"]:c6(),["ReturnReplacementLineItemRequest"]:c7(),["ReturnReplacementTaxRequest"]:c8(),["ReturnResolutionAdjustmentRequest"]:c9(),["ReturnResolutionLineItemRequest"]:c10(),["SharedCodec104"]:c11(),["SharedCodec203"]:c12(),["SharedCodec3023"]:c13(),["SharedCodec3024"]:c14(),["SharedCodec3025"]:c15(),["SharedCodec3026"]:c16(),["SharedCodec3027"]:c17(),["SharedCodec3029"]:c18(),["SharedCodec3030"]:c19(),["SharedCodec3031"]:c20(),["SharedCodec610"]:c21(),["SharedCodec611"]:c22(),["SharedCodec612"]:c23(),["SharedCodec613"]:c24(),["SharedCodec614"]:c25(),["SharedCodec615"]:c26(),["SharedCodec616"]:c27()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateReturnResolutionPreviewRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
