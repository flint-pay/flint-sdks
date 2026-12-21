import { d439 as c0 } from '../descriptors/data/26.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d9403 as c1, d9404 as c2, d9405 as c5 } from '../descriptors/data/426.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8688 as c3 } from '../descriptors/data/386.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8552 as c4 } from '../descriptors/data/376.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d9406 as c6, d9407 as c7 } from '../descriptors/data/427.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d11536 as c8, d11537 as c9, d11539 as c10, d11540 as c14, d11541 as c15, d11542 as c16, d11543 as c17, d11544 as c18, d11545 as c19, d11533 as c24, d11534 as c25, d11535 as c26 } from '../descriptors/data/555.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10584 as c11, d10585 as c12 } from '../descriptors/data/496.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d9516 as c13 } from '../descriptors/data/433.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d11546 as c20, d11547 as c21, d11548 as c22, d11549 as c23 } from '../descriptors/data/556.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d11607 as c27, d11608 as c28 } from '../descriptors/data/559.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d439 as d439 } from '../descriptors/data/26.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d439;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateReturnResolutionRequest"]:c0(),["LineItemFulfillmentOriginRequestModel"]:c1(),["LineItemFulfillmentRequestModel"]:c2(),["MetadataRequest"]:c3(),["MoneyValue"]:c4(),["OrderDraftLineItemTaxCalculationRequestModel"]:c5(),["OrderDraftTaxComponentRequestModel"]:c6(),["OrderDraftTaxJurisdictionRequestModel"]:c7(),["ReturnReplacementLineItemRequest"]:c8(),["ReturnReplacementTaxRequest"]:c9(),["ReturnResolutionAdjustmentRequest"]:c10(),["ReturnResolutionLineItemRequest"]:c11(),["SharedCodec125"]:c12(),["SharedCodec223"]:c13(),["SharedCodec3059"]:c14(),["SharedCodec3060"]:c15(),["SharedCodec3061"]:c16(),["SharedCodec3062"]:c17(),["SharedCodec3063"]:c18(),["SharedCodec3065"]:c19(),["SharedCodec3066"]:c20(),["SharedCodec3067"]:c21(),["SharedCodec628"]:c22(),["SharedCodec629"]:c23(),["SharedCodec631"]:c24(),["SharedCodec633"]:c25(),["SharedCodec634"]:c26(),["SharedCodec635"]:c27(),["SharedCodec636"]:c28()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateReturnResolutionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
