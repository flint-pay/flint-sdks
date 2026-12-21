import { d445 as c0 } from '../descriptors/data/26.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8560 as c1 } from '../descriptors/data/377.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11696 as c2, d11697 as c3, d11698 as c4, d11699 as c5, d11700 as c6, d11701 as c7, d11703 as c10, d11704 as c11, d11705 as c12, d11706 as c13, d11694 as c16, d11695 as c17 } from '../descriptors/data/566.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11690 as c8, d11691 as c9, d11692 as c14, d11693 as c15 } from '../descriptors/data/565.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d445 as d445 } from '../descriptors/data/26.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d445;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateRiskPreviewRequest"]:c0(),["MoneyValue"]:c1(),["RiskPredicateNodeComparisonRequest"]:c2(),["RiskPredicateNodeInListRequest"]:c3(),["RiskPredicateNodeInRequest"]:c4(),["RiskPredicateNodeIsMissingRequest"]:c5(),["RiskPredicateNodeMoneyComparisonRequest"]:c6(),["RiskPredicateNodeRequest"]:c7(),["SharedCodec637"]:c8(),["SharedCodec638"]:c9(),["SharedCodec639"]:c10(),["SharedCodec640"]:c11(),["SharedCodec641"]:c12(),["SharedCodec642"]:c13(),["SharedCodec643"]:c14(),["SharedCodec644"]:c15(),["SharedCodec645"]:c16(),["SharedCodec646"]:c17()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateRiskPreviewRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
