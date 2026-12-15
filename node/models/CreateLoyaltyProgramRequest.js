import { d350 as c0 } from '../descriptors/data/19.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10188 as c1, d10190 as c2, d10195 as c9, d10196 as c16, d10197 as c17, d10198 as c18, d10199 as c19, d10200 as c20 } from '../descriptors/data/471.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8660 as c3 } from '../descriptors/data/385.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8530 as c4 } from '../descriptors/data/375.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10223 as c5, d10224 as c6, d10225 as c7, d10226 as c10, d10227 as c11, d10228 as c12 } from '../descriptors/data/472.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10238 as c8, d10229 as c13, d10230 as c14, d10231 as c15, d10232 as c21, d10233 as c22, d10234 as c23, d10235 as c24 } from '../descriptors/data/473.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d350 as d350 } from '../descriptors/data/19.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d350;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateLoyaltyProgramRequest"]:c0(),["LoyaltyEarningRuleCreateRequest"]:c1(),["LoyaltyPointsNameRequest"]:c2(),["MetadataRequest"]:c3(),["MoneyValue"]:c4(),["PromotionRuleGroupRequest"]:c5(),["PromotionRuleRequest"]:c6(),["PromotionRuleValueRequest"]:c7(),["SharedCodec142"]:c8(),["SharedCodec1939"]:c9(),["SharedCodec1940"]:c10(),["SharedCodec1941"]:c11(),["SharedCodec1942"]:c12(),["SharedCodec1943"]:c13(),["SharedCodec1944"]:c14(),["SharedCodec1945"]:c15(),["SharedCodec1946"]:c16(),["SharedCodec1947"]:c17(),["SharedCodec1948"]:c18(),["SharedCodec1949"]:c19(),["SharedCodec1950"]:c20(),["SharedCodec2731"]:c21(),["SharedCodec2732"]:c22(),["SharedCodec2733"]:c23(),["SharedCodec2734"]:c24()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateLoyaltyProgramRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
