import { d58 as c0 } from '../descriptors/data/3.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10272 as c1 } from '../descriptors/data/475.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10315 as c2 } from '../descriptors/data/480.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10531 as c3, d10533 as c4, d10535 as c5, d10539 as c8, d10540 as c10, d10542 as c16, d10544 as c17, d10545 as c18, d10546 as c19 } from '../descriptors/data/494.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10551 as c6, d10552 as c11 } from '../descriptors/data/495.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10337 as c7, d10338 as c9 } from '../descriptors/data/482.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10347 as c12, d10348 as c13, d10349 as c14, d10350 as c15 } from '../descriptors/data/483.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d58 as d58 } from '../descriptors/data/3.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d58;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["BuyerCreateReturnPreviewRequest"]:c0(),["BuyerCreateReturnResolutionPreviewRequest"]:c1(),["BuyerReturnReplacementLineItemRequest"]:c2(),["CreateReturnEligibilityPreviewRequest"]:c3(),["ReturnEligibilityLineItemRequestModel"]:c4(),["ReturnEligibilitySelectionRequest"]:c5(),["ReturnResolutionLineItemRequest"]:c6(),["SharedCodec100"]:c7(),["SharedCodec101"]:c8(),["SharedCodec102"]:c9(),["SharedCodec103"]:c10(),["SharedCodec104"]:c11(),["SharedCodec176"]:c12(),["SharedCodec177"]:c13(),["SharedCodec178"]:c14(),["SharedCodec179"]:c15(),["SharedCodec2910"]:c16(),["SharedCodec2912"]:c17(),["SharedCodec2913"]:c18(),["SharedCodec2914"]:c19()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeBuyerCreateReturnPreviewRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
