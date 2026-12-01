import { d416 as c0 } from '../descriptors/data/25.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8180 as c1 } from '../descriptors/data/359.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d11166 as c2, d11167 as c3, d11168 as c4, d11169 as c5, d11170 as c6, d11171 as c7, d11173 as c10, d11174 as c11, d11175 as c12, d11176 as c13, d11164 as c16, d11165 as c17 } from '../descriptors/data/536.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d11160 as c8, d11161 as c9, d11162 as c14, d11163 as c15 } from '../descriptors/data/535.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d416 as d416 } from '../descriptors/data/25.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d416;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateRiskPreviewRequest"]:c0(),["MoneyValue"]:c1(),["RiskPredicateNodeComparisonRequest"]:c2(),["RiskPredicateNodeInListRequest"]:c3(),["RiskPredicateNodeInRequest"]:c4(),["RiskPredicateNodeIsMissingRequest"]:c5(),["RiskPredicateNodeMoneyComparisonRequest"]:c6(),["RiskPredicateNodeRequest"]:c7(),["SharedCodec583"]:c8(),["SharedCodec584"]:c9(),["SharedCodec585"]:c10(),["SharedCodec586"]:c11(),["SharedCodec587"]:c12(),["SharedCodec588"]:c13(),["SharedCodec589"]:c14(),["SharedCodec590"]:c15(),["SharedCodec591"]:c16(),["SharedCodec592"]:c17()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateRiskPreviewRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
