import { d9403 as c0, d9404 as c1, d9405 as c3 } from '../descriptors/data/426.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8552 as c2 } from '../descriptors/data/376.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d9406 as c4, d9407 as c5 } from '../descriptors/data/427.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d11537 as c6, d11540 as c8, d11541 as c9, d11542 as c10, d11543 as c11, d11544 as c12 } from '../descriptors/data/555.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d9516 as c7 } from '../descriptors/data/433.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8689 as c13 } from '../descriptors/data/386.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8808 as c14 } from '../descriptors/data/393.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d9066 as c15 } from '../descriptors/data/408.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d11583 as c16, d11584 as c17, d11585 as c18, d11586 as c19, d11587 as c20 } from '../descriptors/data/558.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d11609 as c21 } from '../descriptors/data/559.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d11610 as c22, d11611 as c23 } from '../descriptors/data/560.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8419 as c24 } from '../descriptors/data/359.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8419 as d8419 } from '../descriptors/data/359.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8419;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["LineItemFulfillmentOriginRequestModel"]:c0(),["LineItemFulfillmentRequestModel"]:c1(),["MoneyValue"]:c2(),["OrderDraftLineItemTaxCalculationRequestModel"]:c3(),["OrderDraftTaxComponentRequestModel"]:c4(),["OrderDraftTaxJurisdictionRequestModel"]:c5(),["ReturnReplacementTaxRequest"]:c6(),["SharedCodec223"]:c7(),["SharedCodec3059"]:c8(),["SharedCodec3060"]:c9(),["SharedCodec3061"]:c10(),["SharedCodec3062"]:c11(),["SharedCodec3063"]:c12(),["SharedCodec3363"]:c13(),["SharedCodec3366"]:c14(),["SharedCodec3367"]:c15(),["SharedCodec3473"]:c16(),["SharedCodec3474"]:c17(),["SharedCodec3475"]:c18(),["SharedCodec3476"]:c19(),["SharedCodec3477"]:c20(),["UpdateReturnReplacementLineItemRequest"]:c21(),["UpdateReturnResolutionAdjustmentRequest"]:c22(),["UpdateReturnResolutionLineItemRequest"]:c23(),["UpdateReturnResolutionRequest"]:c24()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateReturnResolutionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
