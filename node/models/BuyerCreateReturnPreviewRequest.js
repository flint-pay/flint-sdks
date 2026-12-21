import { d66 as c0 } from '../descriptors/data/3.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10309 as c1 } from '../descriptors/data/477.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10352 as c2 } from '../descriptors/data/482.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10572 as c3, d10574 as c4, d10576 as c5, d10580 as c8, d10581 as c10, d10583 as c16, d10585 as c17, d10586 as c18, d10587 as c19 } from '../descriptors/data/496.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10590 as c6, d10591 as c11 } from '../descriptors/data/497.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10375 as c7, d10376 as c9, d10385 as c12, d10386 as c13, d10387 as c14, d10388 as c15 } from '../descriptors/data/485.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d66 as d66 } from '../descriptors/data/3.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d66;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["BuyerCreateReturnPreviewRequest"]:c0(),["BuyerCreateReturnResolutionPreviewRequest"]:c1(),["BuyerReturnReplacementLineItemRequest"]:c2(),["CreateReturnEligibilityPreviewRequest"]:c3(),["ReturnEligibilityLineItemRequestModel"]:c4(),["ReturnEligibilitySelectionRequest"]:c5(),["ReturnResolutionLineItemRequest"]:c6(),["SharedCodec121"]:c7(),["SharedCodec122"]:c8(),["SharedCodec123"]:c9(),["SharedCodec124"]:c10(),["SharedCodec125"]:c11(),["SharedCodec196"]:c12(),["SharedCodec197"]:c13(),["SharedCodec198"]:c14(),["SharedCodec199"]:c15(),["SharedCodec2944"]:c16(),["SharedCodec2946"]:c17(),["SharedCodec2947"]:c18(),["SharedCodec2948"]:c19()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeBuyerCreateReturnPreviewRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
