import { d9411 as c0, d9412 as c1, d9413 as c3 } from '../descriptors/data/427.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8560 as c2 } from '../descriptors/data/377.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9414 as c4, d9415 as c5 } from '../descriptors/data/428.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11542 as c6, d11543 as c7, d11546 as c9, d11547 as c10, d11548 as c11, d11549 as c12, d11550 as c13, d11551 as c14 } from '../descriptors/data/556.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9524 as c8 } from '../descriptors/data/434.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11552 as c15, d11553 as c16 } from '../descriptors/data/557.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11542 as d11542 } from '../descriptors/data/556.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11542;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["LineItemFulfillmentOriginRequestModel"]:c0(),["LineItemFulfillmentRequestModel"]:c1(),["MoneyValue"]:c2(),["OrderDraftLineItemTaxCalculationRequestModel"]:c3(),["OrderDraftTaxComponentRequestModel"]:c4(),["OrderDraftTaxJurisdictionRequestModel"]:c5(),["ReturnReplacementLineItemRequest"]:c6(),["ReturnReplacementTaxRequest"]:c7(),["SharedCodec223"]:c8(),["SharedCodec3055"]:c9(),["SharedCodec3056"]:c10(),["SharedCodec3057"]:c11(),["SharedCodec3058"]:c12(),["SharedCodec3059"]:c13(),["SharedCodec3061"]:c14(),["SharedCodec3062"]:c15(),["SharedCodec3063"]:c16()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeReturnReplacementLineItemRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
