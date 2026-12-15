import { d437 as c0 } from '../descriptors/data/26.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8530 as c1 } from '../descriptors/data/375.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11651 as c2, d11652 as c3, d11653 as c4, d11654 as c5, d11655 as c6, d11656 as c7, d11658 as c10, d11659 as c11, d11660 as c12, d11661 as c13, d11649 as c16, d11650 as c17 } from '../descriptors/data/563.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11645 as c8, d11646 as c9, d11647 as c14, d11648 as c15 } from '../descriptors/data/562.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d437 as d437 } from '../descriptors/data/26.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d437;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateRiskPreviewRequest"]:c0(),["MoneyValue"]:c1(),["RiskPredicateNodeComparisonRequest"]:c2(),["RiskPredicateNodeInListRequest"]:c3(),["RiskPredicateNodeInRequest"]:c4(),["RiskPredicateNodeIsMissingRequest"]:c5(),["RiskPredicateNodeMoneyComparisonRequest"]:c6(),["RiskPredicateNodeRequest"]:c7(),["SharedCodec619"]:c8(),["SharedCodec620"]:c9(),["SharedCodec621"]:c10(),["SharedCodec622"]:c11(),["SharedCodec623"]:c12(),["SharedCodec624"]:c13(),["SharedCodec625"]:c14(),["SharedCodec626"]:c15(),["SharedCodec627"]:c16(),["SharedCodec628"]:c17()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateRiskPreviewRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
