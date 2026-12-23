import { d356 as c0 } from '../descriptors/data/19.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10195 as c1, d10197 as c2, d10202 as c9, d10203 as c16, d10204 as c17, d10205 as c18, d10206 as c19, d10207 as c20 } from '../descriptors/data/470.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8673 as c3 } from '../descriptors/data/385.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8537 as c4 } from '../descriptors/data/375.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10230 as c5, d10231 as c6, d10232 as c7, d10233 as c10, d10234 as c11, d10235 as c12 } from '../descriptors/data/471.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10245 as c8, d10236 as c13, d10237 as c14, d10238 as c15, d10239 as c21, d10240 as c22, d10241 as c23, d10242 as c24 } from '../descriptors/data/472.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d356 as d356 } from '../descriptors/data/19.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d356;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateLoyaltyProgramRequest"]:c0(),["LoyaltyEarningRuleCreateRequest"]:c1(),["LoyaltyPointsNameRequest"]:c2(),["MetadataRequest"]:c3(),["MoneyValue"]:c4(),["PromotionRuleGroupRequest"]:c5(),["PromotionRuleRequest"]:c6(),["PromotionRuleValueRequest"]:c7(),["SharedCodec160"]:c8(),["SharedCodec1955"]:c9(),["SharedCodec1956"]:c10(),["SharedCodec1957"]:c11(),["SharedCodec1958"]:c12(),["SharedCodec1959"]:c13(),["SharedCodec1960"]:c14(),["SharedCodec1961"]:c15(),["SharedCodec1962"]:c16(),["SharedCodec1963"]:c17(),["SharedCodec1964"]:c18(),["SharedCodec1965"]:c19(),["SharedCodec1966"]:c20(),["SharedCodec2760"]:c21(),["SharedCodec2761"]:c22(),["SharedCodec2762"]:c23(),["SharedCodec2763"]:c24()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateLoyaltyProgramRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
