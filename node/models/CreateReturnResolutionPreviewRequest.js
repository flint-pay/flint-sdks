import { d11519 as c0 } from '../descriptors/data/554.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d9403 as c1, d9404 as c2, d9405 as c4 } from '../descriptors/data/426.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8552 as c3 } from '../descriptors/data/376.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d9406 as c5, d9407 as c6 } from '../descriptors/data/427.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d11536 as c7, d11537 as c8, d11539 as c9, d11540 as c13, d11541 as c14, d11542 as c15, d11543 as c16, d11544 as c17, d11545 as c18, d11531 as c23, d11533 as c24, d11532 as c25, d11534 as c26, d11535 as c27 } from '../descriptors/data/555.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10584 as c10, d10585 as c11 } from '../descriptors/data/496.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d9516 as c12 } from '../descriptors/data/433.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d11546 as c19, d11547 as c20, d11548 as c21, d11549 as c22 } from '../descriptors/data/556.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d11519 as d11519 } from '../descriptors/data/554.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11519;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateReturnResolutionPreviewRequest"]:c0(),["LineItemFulfillmentOriginRequestModel"]:c1(),["LineItemFulfillmentRequestModel"]:c2(),["MoneyValue"]:c3(),["OrderDraftLineItemTaxCalculationRequestModel"]:c4(),["OrderDraftTaxComponentRequestModel"]:c5(),["OrderDraftTaxJurisdictionRequestModel"]:c6(),["ReturnReplacementLineItemRequest"]:c7(),["ReturnReplacementTaxRequest"]:c8(),["ReturnResolutionAdjustmentRequest"]:c9(),["ReturnResolutionLineItemRequest"]:c10(),["SharedCodec125"]:c11(),["SharedCodec223"]:c12(),["SharedCodec3059"]:c13(),["SharedCodec3060"]:c14(),["SharedCodec3061"]:c15(),["SharedCodec3062"]:c16(),["SharedCodec3063"]:c17(),["SharedCodec3065"]:c18(),["SharedCodec3066"]:c19(),["SharedCodec3067"]:c20(),["SharedCodec628"]:c21(),["SharedCodec629"]:c22(),["SharedCodec630"]:c23(),["SharedCodec631"]:c24(),["SharedCodec632"]:c25(),["SharedCodec633"]:c26(),["SharedCodec634"]:c27()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateReturnResolutionPreviewRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
