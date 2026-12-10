import { d10154 as c0, d10155 as c1, d10161 as c13, d10162 as c14, d10166 as c15, d10167 as c16, d10168 as c17 } from '../descriptors/data/469.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d8505 as c2 } from '../descriptors/data/374.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d10188 as c3, d10189 as c4, d10190 as c5, d10191 as c7, d10192 as c8, d10193 as c9, d10194 as c10, d10195 as c11, d10196 as c12, d10169 as c18, d10197 as c19, d10198 as c20, d10199 as c21, d10200 as c22, d10170 as c25 } from '../descriptors/data/470.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d10203 as c6 } from '../descriptors/data/471.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d8636 as c23 } from '../descriptors/data/383.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d8744 as c24 } from '../descriptors/data/391.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d8326 as c26 } from '../descriptors/data/352.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d8326 as d8326 } from '../descriptors/data/352.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8326;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["LoyaltyEarningRuleUpdateRequest"]:c0(),["LoyaltyPointsNameRequest"]:c1(),["MoneyValue"]:c2(),["PromotionRuleGroupRequest"]:c3(),["PromotionRuleRequest"]:c4(),["PromotionRuleValueRequest"]:c5(),["SharedCodec142"]:c6(),["SharedCodec1928"]:c7(),["SharedCodec1929"]:c8(),["SharedCodec1930"]:c9(),["SharedCodec1931"]:c10(),["SharedCodec1932"]:c11(),["SharedCodec1933"]:c12(),["SharedCodec1934"]:c13(),["SharedCodec1935"]:c14(),["SharedCodec1940"]:c15(),["SharedCodec1941"]:c16(),["SharedCodec1942"]:c17(),["SharedCodec1943"]:c18(),["SharedCodec2716"]:c19(),["SharedCodec2717"]:c20(),["SharedCodec2718"]:c21(),["SharedCodec2719"]:c22(),["SharedCodec3308"]:c23(),["SharedCodec3311"]:c24(),["SharedCodec3368"]:c25(),["UpdateLoyaltyProgramRequest"]:c26()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateLoyaltyProgramRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
