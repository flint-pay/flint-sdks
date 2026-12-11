import { d58 as c0 } from '../descriptors/data/3.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d10237 as c1 } from '../descriptors/data/472.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d10280 as c2 } from '../descriptors/data/477.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d10493 as c3, d10495 as c4, d10497 as c5, d10501 as c8, d10502 as c10, d10504 as c16, d10506 as c17, d10507 as c18, d10508 as c19 } from '../descriptors/data/491.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d10513 as c6, d10514 as c11 } from '../descriptors/data/492.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d10302 as c7, d10303 as c9, d10312 as c12, d10313 as c13, d10314 as c14, d10315 as c15 } from '../descriptors/data/480.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d58 as d58 } from '../descriptors/data/3.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d58;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["BuyerCreateReturnPreviewRequest"]:c0(),["BuyerCreateReturnResolutionPreviewRequest"]:c1(),["BuyerReturnReplacementLineItemRequest"]:c2(),["CreateReturnEligibilityPreviewRequest"]:c3(),["ReturnEligibilityLineItemRequestModel"]:c4(),["ReturnEligibilitySelectionRequest"]:c5(),["ReturnResolutionLineItemRequest"]:c6(),["SharedCodec100"]:c7(),["SharedCodec101"]:c8(),["SharedCodec102"]:c9(),["SharedCodec103"]:c10(),["SharedCodec104"]:c11(),["SharedCodec176"]:c12(),["SharedCodec177"]:c13(),["SharedCodec178"]:c14(),["SharedCodec179"]:c15(),["SharedCodec2894"]:c16(),["SharedCodec2896"]:c17(),["SharedCodec2897"]:c18(),["SharedCodec2898"]:c19()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeBuyerCreateReturnPreviewRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
