import { d358 as c0 } from '../descriptors/data/19.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d10218 as c1, d10220 as c2, d10225 as c9, d10226 as c16, d10227 as c17, d10228 as c18, d10229 as c19, d10230 as c20 } from '../descriptors/data/472.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8688 as c3 } from '../descriptors/data/386.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8552 as c4 } from '../descriptors/data/376.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d10253 as c5, d10254 as c6, d10255 as c7, d10256 as c10, d10257 as c11, d10258 as c12 } from '../descriptors/data/473.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d10268 as c8, d10259 as c13, d10260 as c14, d10261 as c15, d10262 as c21, d10263 as c22, d10264 as c23, d10265 as c24 } from '../descriptors/data/474.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d358 as d358 } from '../descriptors/data/19.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d358;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateLoyaltyProgramRequest"]:c0(),["LoyaltyEarningRuleCreateRequest"]:c1(),["LoyaltyPointsNameRequest"]:c2(),["MetadataRequest"]:c3(),["MoneyValue"]:c4(),["PromotionRuleGroupRequest"]:c5(),["PromotionRuleRequest"]:c6(),["PromotionRuleValueRequest"]:c7(),["SharedCodec162"]:c8(),["SharedCodec1957"]:c9(),["SharedCodec1958"]:c10(),["SharedCodec1959"]:c11(),["SharedCodec1960"]:c12(),["SharedCodec1961"]:c13(),["SharedCodec1962"]:c14(),["SharedCodec1963"]:c15(),["SharedCodec1964"]:c16(),["SharedCodec1965"]:c17(),["SharedCodec1966"]:c18(),["SharedCodec1967"]:c19(),["SharedCodec1968"]:c20(),["SharedCodec2763"]:c21(),["SharedCodec2764"]:c22(),["SharedCodec2765"]:c23(),["SharedCodec2766"]:c24()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateLoyaltyProgramRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
