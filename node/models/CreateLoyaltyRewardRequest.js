import { d357 as c0 } from '../descriptors/data/19.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10254 as c1, d10255 as c2, d10236 as c11, d10237 as c12, d10238 as c13, d10256 as c14, d10257 as c15, d10258 as c16, d10259 as c17, d10260 as c18, d10239 as c19, d10240 as c20, d10241 as c21, d10242 as c22 } from '../descriptors/data/472.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8673 as c3 } from '../descriptors/data/385.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8537 as c4 } from '../descriptors/data/375.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10230 as c5, d10231 as c6, d10232 as c7, d10233 as c8, d10234 as c9, d10235 as c10 } from '../descriptors/data/471.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d357 as d357 } from '../descriptors/data/19.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d357;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateLoyaltyRewardRequest"]:c0(),["LoyaltyRewardApplicationMethodRequest"]:c1(),["LoyaltyRewardDiscountRequest"]:c2(),["MetadataRequest"]:c3(),["MoneyValue"]:c4(),["PromotionRuleGroupRequest"]:c5(),["PromotionRuleRequest"]:c6(),["PromotionRuleValueRequest"]:c7(),["SharedCodec1956"]:c8(),["SharedCodec1957"]:c9(),["SharedCodec1958"]:c10(),["SharedCodec1959"]:c11(),["SharedCodec1960"]:c12(),["SharedCodec1961"]:c13(),["SharedCodec1996"]:c14(),["SharedCodec1997"]:c15(),["SharedCodec2002"]:c16(),["SharedCodec2003"]:c17(),["SharedCodec2004"]:c18(),["SharedCodec2760"]:c19(),["SharedCodec2761"]:c20(),["SharedCodec2762"]:c21(),["SharedCodec2763"]:c22()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateLoyaltyRewardRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
