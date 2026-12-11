import { d11431 as c0 } from '../descriptors/data/549.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d9339 as c1, d9340 as c2 } from '../descriptors/data/423.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d8505 as c3 } from '../descriptors/data/374.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d9341 as c4, d9342 as c5, d9343 as c6 } from '../descriptors/data/424.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d11448 as c7, d11449 as c8, d11451 as c9, d11452 as c13, d11453 as c14, d11454 as c15, d11455 as c16, d11456 as c17, d11457 as c18, d11443 as c23, d11445 as c24, d11444 as c25, d11446 as c26, d11447 as c27 } from '../descriptors/data/550.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d10513 as c10, d10514 as c11 } from '../descriptors/data/492.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d9452 as c12 } from '../descriptors/data/430.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d11458 as c19, d11459 as c20, d11460 as c21, d11461 as c22 } from '../descriptors/data/551.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d11431 as d11431 } from '../descriptors/data/549.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11431;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateReturnResolutionPreviewRequest"]:c0(),["LineItemFulfillmentOriginRequestModel"]:c1(),["LineItemFulfillmentRequestModel"]:c2(),["MoneyValue"]:c3(),["OrderDraftLineItemTaxCalculationRequestModel"]:c4(),["OrderDraftTaxComponentRequestModel"]:c5(),["OrderDraftTaxJurisdictionRequestModel"]:c6(),["ReturnReplacementLineItemRequest"]:c7(),["ReturnReplacementTaxRequest"]:c8(),["ReturnResolutionAdjustmentRequest"]:c9(),["ReturnResolutionLineItemRequest"]:c10(),["SharedCodec104"]:c11(),["SharedCodec203"]:c12(),["SharedCodec3006"]:c13(),["SharedCodec3007"]:c14(),["SharedCodec3008"]:c15(),["SharedCodec3009"]:c16(),["SharedCodec3010"]:c17(),["SharedCodec3012"]:c18(),["SharedCodec3013"]:c19(),["SharedCodec3014"]:c20(),["SharedCodec598"]:c21(),["SharedCodec599"]:c22(),["SharedCodec600"]:c23(),["SharedCodec601"]:c24(),["SharedCodec602"]:c25(),["SharedCodec603"]:c26(),["SharedCodec604"]:c27()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateReturnResolutionPreviewRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
