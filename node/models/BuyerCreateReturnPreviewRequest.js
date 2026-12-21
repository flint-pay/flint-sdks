import { d66 as c0 } from '../descriptors/data/3.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10303 as c1 } from '../descriptors/data/476.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10346 as c2 } from '../descriptors/data/481.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10566 as c3, d10568 as c4, d10570 as c5, d10574 as c8, d10575 as c10, d10577 as c16, d10579 as c17, d10580 as c18, d10581 as c19 } from '../descriptors/data/495.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10584 as c6, d10585 as c11 } from '../descriptors/data/496.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10369 as c7, d10370 as c9, d10379 as c12, d10380 as c13, d10381 as c14, d10382 as c15 } from '../descriptors/data/484.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d66 as d66 } from '../descriptors/data/3.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d66;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["BuyerCreateReturnPreviewRequest"]:c0(),["BuyerCreateReturnResolutionPreviewRequest"]:c1(),["BuyerReturnReplacementLineItemRequest"]:c2(),["CreateReturnEligibilityPreviewRequest"]:c3(),["ReturnEligibilityLineItemRequestModel"]:c4(),["ReturnEligibilitySelectionRequest"]:c5(),["ReturnResolutionLineItemRequest"]:c6(),["SharedCodec121"]:c7(),["SharedCodec122"]:c8(),["SharedCodec123"]:c9(),["SharedCodec124"]:c10(),["SharedCodec125"]:c11(),["SharedCodec196"]:c12(),["SharedCodec197"]:c13(),["SharedCodec198"]:c14(),["SharedCodec199"]:c15(),["SharedCodec2948"]:c16(),["SharedCodec2950"]:c17(),["SharedCodec2951"]:c18(),["SharedCodec2952"]:c19()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeBuyerCreateReturnPreviewRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
