import { d1334 as c0 } from '../descriptors/data/67.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d8505 as c1 } from '../descriptors/data/374.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d10188 as c2, d10189 as c3, d10190 as c4, d10192 as c5, d10193 as c6, d10194 as c7, d10195 as c8, d10196 as c9, d10197 as c10, d10198 as c11, d10199 as c12, d10200 as c13 } from '../descriptors/data/470.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d1334 as d1334 } from '../descriptors/data/67.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1334;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["LoyaltyRewardPercentOffMethodRequest"]:c0(),["MoneyValue"]:c1(),["PromotionRuleGroupRequest"]:c2(),["PromotionRuleRequest"]:c3(),["PromotionRuleValueRequest"]:c4(),["SharedCodec1929"]:c5(),["SharedCodec1930"]:c6(),["SharedCodec1931"]:c7(),["SharedCodec1932"]:c8(),["SharedCodec1933"]:c9(),["SharedCodec2716"]:c10(),["SharedCodec2717"]:c11(),["SharedCodec2718"]:c12(),["SharedCodec2719"]:c13()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeLoyaltyRewardPercentOffMethodRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
