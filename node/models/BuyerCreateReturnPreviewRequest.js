import { d65 as c0 } from '../descriptors/data/3.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10281 as c1 } from '../descriptors/data/475.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10324 as c2 } from '../descriptors/data/480.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10554 as c3, d10556 as c4, d10558 as c5, d10561 as c8, d10562 as c10, d10564 as c16 } from '../descriptors/data/494.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10569 as c6, d10570 as c11, d10566 as c17, d10567 as c18, d10568 as c19 } from '../descriptors/data/495.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10347 as c7, d10348 as c9, d10357 as c12, d10358 as c13, d10359 as c14, d10360 as c15 } from '../descriptors/data/483.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d65 as d65 } from '../descriptors/data/3.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d65;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["BuyerCreateReturnPreviewRequest"]:c0(),["BuyerCreateReturnResolutionPreviewRequest"]:c1(),["BuyerReturnReplacementLineItemRequest"]:c2(),["CreateReturnEligibilityPreviewRequest"]:c3(),["ReturnEligibilityLineItemRequestModel"]:c4(),["ReturnEligibilitySelectionRequest"]:c5(),["ReturnResolutionLineItemRequest"]:c6(),["SharedCodec118"]:c7(),["SharedCodec119"]:c8(),["SharedCodec120"]:c9(),["SharedCodec121"]:c10(),["SharedCodec122"]:c11(),["SharedCodec193"]:c12(),["SharedCodec194"]:c13(),["SharedCodec195"]:c14(),["SharedCodec196"]:c15(),["SharedCodec2944"]:c16(),["SharedCodec2946"]:c17(),["SharedCodec2947"]:c18(),["SharedCodec2948"]:c19()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeBuyerCreateReturnPreviewRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
