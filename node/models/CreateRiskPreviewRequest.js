import { d435 as c0 } from '../descriptors/data/26.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d8505 as c1 } from '../descriptors/data/374.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d11599 as c2, d11600 as c3, d11601 as c4, d11602 as c5, d11603 as c6, d11604 as c7, d11593 as c8, d11594 as c9, d11606 as c10, d11607 as c11, d11608 as c12, d11609 as c13, d11595 as c14, d11596 as c15, d11597 as c16, d11598 as c17 } from '../descriptors/data/559.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d435 as d435 } from '../descriptors/data/26.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d435;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateRiskPreviewRequest"]:c0(),["MoneyValue"]:c1(),["RiskPredicateNodeComparisonRequest"]:c2(),["RiskPredicateNodeInListRequest"]:c3(),["RiskPredicateNodeInRequest"]:c4(),["RiskPredicateNodeIsMissingRequest"]:c5(),["RiskPredicateNodeMoneyComparisonRequest"]:c6(),["RiskPredicateNodeRequest"]:c7(),["SharedCodec607"]:c8(),["SharedCodec608"]:c9(),["SharedCodec609"]:c10(),["SharedCodec610"]:c11(),["SharedCodec611"]:c12(),["SharedCodec612"]:c13(),["SharedCodec613"]:c14(),["SharedCodec614"]:c15(),["SharedCodec615"]:c16(),["SharedCodec616"]:c17()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateRiskPreviewRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
