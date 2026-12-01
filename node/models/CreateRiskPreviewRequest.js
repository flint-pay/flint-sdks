import { d416 as c0 } from '../descriptors/data/25.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8185 as c1 } from '../descriptors/data/359.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d11175 as c2, d11176 as c3, d11177 as c4, d11178 as c5, d11179 as c6, d11180 as c7, d11182 as c10, d11183 as c11, d11184 as c12, d11185 as c13, d11173 as c16, d11174 as c17 } from '../descriptors/data/537.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d11169 as c8, d11170 as c9, d11171 as c14, d11172 as c15 } from '../descriptors/data/536.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d416 as d416 } from '../descriptors/data/25.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d416;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateRiskPreviewRequest"]:c0(),["MoneyValue"]:c1(),["RiskPredicateNodeComparisonRequest"]:c2(),["RiskPredicateNodeInListRequest"]:c3(),["RiskPredicateNodeInRequest"]:c4(),["RiskPredicateNodeIsMissingRequest"]:c5(),["RiskPredicateNodeMoneyComparisonRequest"]:c6(),["RiskPredicateNodeRequest"]:c7(),["SharedCodec584"]:c8(),["SharedCodec585"]:c9(),["SharedCodec586"]:c10(),["SharedCodec587"]:c11(),["SharedCodec588"]:c12(),["SharedCodec589"]:c13(),["SharedCodec590"]:c14(),["SharedCodec591"]:c15(),["SharedCodec592"]:c16(),["SharedCodec593"]:c17()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateRiskPreviewRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
