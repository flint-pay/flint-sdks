import { d11525 as c0 } from '../descriptors/data/555.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9411 as c1, d9412 as c2, d9413 as c4 } from '../descriptors/data/427.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8560 as c3 } from '../descriptors/data/377.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9414 as c5, d9415 as c6 } from '../descriptors/data/428.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11542 as c7, d11543 as c8, d11545 as c9, d11546 as c13, d11547 as c14, d11548 as c15, d11549 as c16, d11550 as c17, d11551 as c18, d11537 as c23, d11539 as c24, d11538 as c25, d11540 as c26, d11541 as c27 } from '../descriptors/data/556.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10590 as c10, d10591 as c11 } from '../descriptors/data/497.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9524 as c12 } from '../descriptors/data/434.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11552 as c19, d11553 as c20, d11554 as c21, d11555 as c22 } from '../descriptors/data/557.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11525 as d11525 } from '../descriptors/data/555.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11525;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateReturnResolutionPreviewRequest"]:c0(),["LineItemFulfillmentOriginRequestModel"]:c1(),["LineItemFulfillmentRequestModel"]:c2(),["MoneyValue"]:c3(),["OrderDraftLineItemTaxCalculationRequestModel"]:c4(),["OrderDraftTaxComponentRequestModel"]:c5(),["OrderDraftTaxJurisdictionRequestModel"]:c6(),["ReturnReplacementLineItemRequest"]:c7(),["ReturnReplacementTaxRequest"]:c8(),["ReturnResolutionAdjustmentRequest"]:c9(),["ReturnResolutionLineItemRequest"]:c10(),["SharedCodec125"]:c11(),["SharedCodec223"]:c12(),["SharedCodec3055"]:c13(),["SharedCodec3056"]:c14(),["SharedCodec3057"]:c15(),["SharedCodec3058"]:c16(),["SharedCodec3059"]:c17(),["SharedCodec3061"]:c18(),["SharedCodec3062"]:c19(),["SharedCodec3063"]:c20(),["SharedCodec628"]:c21(),["SharedCodec629"]:c22(),["SharedCodec630"]:c23(),["SharedCodec631"]:c24(),["SharedCodec632"]:c25(),["SharedCodec633"]:c26(),["SharedCodec634"]:c27()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateReturnResolutionPreviewRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
