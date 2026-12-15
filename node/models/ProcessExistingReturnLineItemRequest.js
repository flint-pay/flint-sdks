import { d9374 as c0, d9375 as c1, d9376 as c4 } from '../descriptors/data/425.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8660 as c2 } from '../descriptors/data/385.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8530 as c3 } from '../descriptors/data/375.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9377 as c5, d9378 as c6 } from '../descriptors/data/426.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11576 as c7 } from '../descriptors/data/558.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11583 as c8, d11584 as c9, d11585 as c10, d11587 as c11 } from '../descriptors/data/559.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11497 as c12, d11498 as c13, d11500 as c14, d11501 as c18, d11502 as c19, d11503 as c20, d11504 as c21, d11505 as c22, d11506 as c23 } from '../descriptors/data/553.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9487 as c15 } from '../descriptors/data/432.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11592 as c16, d11593 as c17 } from '../descriptors/data/560.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11507 as c24, d11508 as c25, d11509 as c26, d11510 as c27 } from '../descriptors/data/554.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11576 as d11576 } from '../descriptors/data/558.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11576;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["LineItemFulfillmentOriginRequestModel"]:c0(),["LineItemFulfillmentRequestModel"]:c1(),["MetadataRequest"]:c2(),["MoneyValue"]:c3(),["OrderDraftLineItemTaxCalculationRequestModel"]:c4(),["OrderDraftTaxComponentRequestModel"]:c5(),["OrderDraftTaxJurisdictionRequestModel"]:c6(),["ProcessExistingReturnLineItemRequest"]:c7(),["ReturnProcessDecision"]:c8(),["ReturnProcessDispositionRequest"]:c9(),["ReturnProcessInspectionRequest"]:c10(),["ReturnProcessResolutionRequest"]:c11(),["ReturnReplacementLineItemRequest"]:c12(),["ReturnReplacementTaxRequest"]:c13(),["ReturnResolutionAdjustmentRequest"]:c14(),["SharedCodec203"]:c15(),["SharedCodec2947"]:c16(),["SharedCodec2948"]:c17(),["SharedCodec3023"]:c18(),["SharedCodec3024"]:c19(),["SharedCodec3025"]:c20(),["SharedCodec3026"]:c21(),["SharedCodec3027"]:c22(),["SharedCodec3029"]:c23(),["SharedCodec3030"]:c24(),["SharedCodec3031"]:c25(),["SharedCodec610"]:c26(),["SharedCodec611"]:c27()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeProcessExistingReturnLineItemRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
