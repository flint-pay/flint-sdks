import { d10196 as c0, d10197 as c1, d10203 as c13, d10204 as c14, d10208 as c15 } from '../descriptors/data/470.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8537 as c2 } from '../descriptors/data/375.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10230 as c3, d10231 as c4, d10232 as c5, d10233 as c7, d10234 as c8, d10235 as c9, d10209 as c16, d10210 as c17, d10211 as c18, d10212 as c25 } from '../descriptors/data/471.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10245 as c6, d10236 as c10, d10237 as c11, d10238 as c12, d10239 as c19, d10240 as c20, d10241 as c21, d10242 as c22 } from '../descriptors/data/472.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8674 as c23 } from '../descriptors/data/385.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8793 as c24 } from '../descriptors/data/392.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8364 as c26 } from '../descriptors/data/355.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8364 as d8364 } from '../descriptors/data/355.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8364;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["LoyaltyEarningRuleUpdateRequest"]:c0(),["LoyaltyPointsNameRequest"]:c1(),["MoneyValue"]:c2(),["PromotionRuleGroupRequest"]:c3(),["PromotionRuleRequest"]:c4(),["PromotionRuleValueRequest"]:c5(),["SharedCodec160"]:c6(),["SharedCodec1956"]:c7(),["SharedCodec1957"]:c8(),["SharedCodec1958"]:c9(),["SharedCodec1959"]:c10(),["SharedCodec1960"]:c11(),["SharedCodec1961"]:c12(),["SharedCodec1962"]:c13(),["SharedCodec1963"]:c14(),["SharedCodec1968"]:c15(),["SharedCodec1969"]:c16(),["SharedCodec1970"]:c17(),["SharedCodec1971"]:c18(),["SharedCodec2760"]:c19(),["SharedCodec2761"]:c20(),["SharedCodec2762"]:c21(),["SharedCodec2763"]:c22(),["SharedCodec3357"]:c23(),["SharedCodec3360"]:c24(),["SharedCodec3417"]:c25(),["UpdateLoyaltyProgramRequest"]:c26()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateLoyaltyProgramRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
