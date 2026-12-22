import { d444 as c0 } from '../descriptors/data/26.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8537 as c1 } from '../descriptors/data/375.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11665 as c2, d11666 as c3, d11667 as c4, d11668 as c5, d11669 as c6, d11670 as c7, d11659 as c8, d11660 as c9, d11672 as c10, d11673 as c11, d11674 as c12, d11675 as c13, d11662 as c14, d11663 as c15 } from '../descriptors/data/562.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d444 as d444 } from '../descriptors/data/26.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d444;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateRiskPreviewRequestInline"]:c0(),["MoneyValue"]:c1(),["RiskPredicateNodeComparisonRequest"]:c2(),["RiskPredicateNodeInListRequest"]:c3(),["RiskPredicateNodeInRequest"]:c4(),["RiskPredicateNodeIsMissingRequest"]:c5(),["RiskPredicateNodeMoneyComparisonRequest"]:c6(),["RiskPredicateNodeRequest"]:c7(),["SharedCodec635"]:c8(),["SharedCodec636"]:c9(),["SharedCodec637"]:c10(),["SharedCodec638"]:c11(),["SharedCodec639"]:c12(),["SharedCodec640"]:c13(),["SharedCodec642"]:c14(),["SharedCodec643"]:c15()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateRiskPreviewRequestInline(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
