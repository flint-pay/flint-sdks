import { d445 as c0 } from '../descriptors/data/26.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8552 as c1 } from '../descriptors/data/376.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d11688 as c2, d11689 as c3, d11690 as c4, d11691 as c5, d11692 as c6, d11693 as c7, d11695 as c10, d11696 as c11, d11697 as c12, d11698 as c13, d11686 as c16, d11687 as c17 } from '../descriptors/data/565.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d11682 as c8, d11683 as c9, d11684 as c14, d11685 as c15 } from '../descriptors/data/564.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d445 as d445 } from '../descriptors/data/26.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d445;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateRiskPreviewRequest"]:c0(),["MoneyValue"]:c1(),["RiskPredicateNodeComparisonRequest"]:c2(),["RiskPredicateNodeInListRequest"]:c3(),["RiskPredicateNodeInRequest"]:c4(),["RiskPredicateNodeIsMissingRequest"]:c5(),["RiskPredicateNodeMoneyComparisonRequest"]:c6(),["RiskPredicateNodeRequest"]:c7(),["SharedCodec637"]:c8(),["SharedCodec638"]:c9(),["SharedCodec639"]:c10(),["SharedCodec640"]:c11(),["SharedCodec641"]:c12(),["SharedCodec642"]:c13(),["SharedCodec643"]:c14(),["SharedCodec644"]:c15(),["SharedCodec645"]:c16(),["SharedCodec646"]:c17()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateRiskPreviewRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
