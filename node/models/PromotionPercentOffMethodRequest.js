import { d8505 as c0 } from '../descriptors/data/374.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d1808 as c1 } from '../descriptors/data/90.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d11249 as c2 } from '../descriptors/data/537.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d10188 as c3, d10189 as c4, d10190 as c5, d10192 as c6, d10193 as c7, d10194 as c8, d10195 as c9, d10196 as c10, d10197 as c16, d10198 as c17, d10199 as c18, d10200 as c19 } from '../descriptors/data/470.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d10487 as c11, d10488 as c12, d10489 as c13, d10490 as c14, d10491 as c15 } from '../descriptors/data/491.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d1808 as d1808 } from '../descriptors/data/90.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1808;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["PromotionPercentOffMethodRequest"]:c1(),["PromotionRecurrenceRequest"]:c2(),["PromotionRuleGroupRequest"]:c3(),["PromotionRuleRequest"]:c4(),["PromotionRuleValueRequest"]:c5(),["SharedCodec1929"]:c6(),["SharedCodec1930"]:c7(),["SharedCodec1931"]:c8(),["SharedCodec1932"]:c9(),["SharedCodec1933"]:c10(),["SharedCodec2656"]:c11(),["SharedCodec2657"]:c12(),["SharedCodec2658"]:c13(),["SharedCodec2659"]:c14(),["SharedCodec2660"]:c15(),["SharedCodec2716"]:c16(),["SharedCodec2717"]:c17(),["SharedCodec2718"]:c18(),["SharedCodec2719"]:c19()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePromotionPercentOffMethodRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
