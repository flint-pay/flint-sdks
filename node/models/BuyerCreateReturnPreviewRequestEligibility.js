import { d59 as c0 } from '../descriptors/data/3.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d10237 as c1 } from '../descriptors/data/472.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d10280 as c2 } from '../descriptors/data/477.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d10493 as c3, d10495 as c4, d10497 as c5, d10501 as c7, d10504 as c13, d10506 as c14, d10507 as c15, d10508 as c16 } from '../descriptors/data/491.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d10513 as c6, d10514 as c8 } from '../descriptors/data/492.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d10312 as c9, d10313 as c10, d10314 as c11, d10315 as c12 } from '../descriptors/data/480.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d59 as d59 } from '../descriptors/data/3.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d59;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["BuyerCreateReturnPreviewRequestEligibility"]:c0(),["BuyerCreateReturnResolutionPreviewRequest"]:c1(),["BuyerReturnReplacementLineItemRequest"]:c2(),["CreateReturnEligibilityPreviewRequest"]:c3(),["ReturnEligibilityLineItemRequestModel"]:c4(),["ReturnEligibilitySelectionRequest"]:c5(),["ReturnResolutionLineItemRequest"]:c6(),["SharedCodec101"]:c7(),["SharedCodec104"]:c8(),["SharedCodec176"]:c9(),["SharedCodec177"]:c10(),["SharedCodec178"]:c11(),["SharedCodec179"]:c12(),["SharedCodec2894"]:c13(),["SharedCodec2896"]:c14(),["SharedCodec2897"]:c15(),["SharedCodec2898"]:c16()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeBuyerCreateReturnPreviewRequestEligibility(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
