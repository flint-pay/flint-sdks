import { d416 as c0 } from '../descriptors/data/25.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8171 as c1 } from '../descriptors/data/359.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d11155 as c2, d11156 as c3, d11157 as c4, d11158 as c5, d11159 as c6, d11160 as c7, d11162 as c10, d11163 as c11, d11164 as c12, d11165 as c13, d11153 as c16, d11154 as c17 } from '../descriptors/data/536.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d11149 as c8, d11150 as c9, d11151 as c14, d11152 as c15 } from '../descriptors/data/535.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d416 as d416 } from '../descriptors/data/25.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d416;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateRiskPreviewRequest"]:c0(),["MoneyValue"]:c1(),["RiskPredicateNodeComparisonRequest"]:c2(),["RiskPredicateNodeInListRequest"]:c3(),["RiskPredicateNodeInRequest"]:c4(),["RiskPredicateNodeIsMissingRequest"]:c5(),["RiskPredicateNodeMoneyComparisonRequest"]:c6(),["RiskPredicateNodeRequest"]:c7(),["SharedCodec583"]:c8(),["SharedCodec584"]:c9(),["SharedCodec585"]:c10(),["SharedCodec586"]:c11(),["SharedCodec587"]:c12(),["SharedCodec588"]:c13(),["SharedCodec589"]:c14(),["SharedCodec590"]:c15(),["SharedCodec591"]:c16(),["SharedCodec592"]:c17()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateRiskPreviewRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
