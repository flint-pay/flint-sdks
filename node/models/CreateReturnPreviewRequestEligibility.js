import { d10493 as c0, d10495 as c9, d10497 as c10, d10501 as c15, d10504 as c18, d10506 as c19, d10507 as c20, d10508 as c21 } from '../descriptors/data/491.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d419 as c1 } from '../descriptors/data/25.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d11431 as c2 } from '../descriptors/data/549.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d9339 as c3, d9340 as c4 } from '../descriptors/data/423.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d8505 as c5 } from '../descriptors/data/374.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d9341 as c6, d9342 as c7, d9343 as c8 } from '../descriptors/data/424.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d11448 as c11, d11449 as c12, d11451 as c13, d11452 as c22, d11453 as c23, d11454 as c24, d11455 as c25, d11456 as c26, d11457 as c27, d11443 as c32, d11445 as c33, d11444 as c34, d11446 as c35, d11447 as c36 } from '../descriptors/data/550.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d10513 as c14, d10514 as c16 } from '../descriptors/data/492.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d9452 as c17 } from '../descriptors/data/430.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d11458 as c28, d11459 as c29, d11460 as c30, d11461 as c31 } from '../descriptors/data/551.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d419 as d419 } from '../descriptors/data/25.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d419;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateReturnEligibilityPreviewRequest"]:c0(),["CreateReturnPreviewRequestEligibility"]:c1(),["CreateReturnResolutionPreviewRequest"]:c2(),["LineItemFulfillmentOriginRequestModel"]:c3(),["LineItemFulfillmentRequestModel"]:c4(),["MoneyValue"]:c5(),["OrderDraftLineItemTaxCalculationRequestModel"]:c6(),["OrderDraftTaxComponentRequestModel"]:c7(),["OrderDraftTaxJurisdictionRequestModel"]:c8(),["ReturnEligibilityLineItemRequestModel"]:c9(),["ReturnEligibilitySelectionRequest"]:c10(),["ReturnReplacementLineItemRequest"]:c11(),["ReturnReplacementTaxRequest"]:c12(),["ReturnResolutionAdjustmentRequest"]:c13(),["ReturnResolutionLineItemRequest"]:c14(),["SharedCodec101"]:c15(),["SharedCodec104"]:c16(),["SharedCodec203"]:c17(),["SharedCodec2894"]:c18(),["SharedCodec2896"]:c19(),["SharedCodec2897"]:c20(),["SharedCodec2898"]:c21(),["SharedCodec3006"]:c22(),["SharedCodec3007"]:c23(),["SharedCodec3008"]:c24(),["SharedCodec3009"]:c25(),["SharedCodec3010"]:c26(),["SharedCodec3012"]:c27(),["SharedCodec3013"]:c28(),["SharedCodec3014"]:c29(),["SharedCodec598"]:c30(),["SharedCodec599"]:c31(),["SharedCodec600"]:c32(),["SharedCodec601"]:c33(),["SharedCodec602"]:c34(),["SharedCodec603"]:c35(),["SharedCodec604"]:c36()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateReturnPreviewRequestEligibility(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
