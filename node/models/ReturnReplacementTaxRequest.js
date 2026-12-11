import { d8505 as c0 } from '../descriptors/data/374.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d9341 as c1, d9342 as c2, d9343 as c3 } from '../descriptors/data/424.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d11449 as c4 } from '../descriptors/data/550.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d11449 as d11449 } from '../descriptors/data/550.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11449;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["OrderDraftLineItemTaxCalculationRequestModel"]:c1(),["OrderDraftTaxComponentRequestModel"]:c2(),["OrderDraftTaxJurisdictionRequestModel"]:c3(),["ReturnReplacementTaxRequest"]:c4()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeReturnReplacementTaxRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
