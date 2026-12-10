import { d8505 as c0 } from '../descriptors/data/374.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d8857 as c1 } from '../descriptors/data/397.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d11244 as c2 } from '../descriptors/data/536.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d11249 as c3, d11254 as c18, d11255 as c19, d11256 as c20 } from '../descriptors/data/537.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d10188 as c4, d10189 as c5, d10190 as c6, d10192 as c7, d10193 as c8, d10194 as c9, d10195 as c10, d10196 as c11, d10197 as c21, d10198 as c22, d10199 as c23, d10200 as c24 } from '../descriptors/data/470.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d11085 as c12 } from '../descriptors/data/527.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d10487 as c13, d10488 as c14, d10489 as c15, d10490 as c16, d10491 as c17 } from '../descriptors/data/491.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d11244 as d11244 } from '../descriptors/data/536.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11244;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["PlatformFeeMoney"]:c1(),["PromotionApplicationMethodRequest"]:c2(),["PromotionRecurrenceRequest"]:c3(),["PromotionRuleGroupRequest"]:c4(),["PromotionRuleRequest"]:c5(),["PromotionRuleValueRequest"]:c6(),["SharedCodec1929"]:c7(),["SharedCodec1930"]:c8(),["SharedCodec1931"]:c9(),["SharedCodec1932"]:c10(),["SharedCodec1933"]:c11(),["SharedCodec2649"]:c12(),["SharedCodec2656"]:c13(),["SharedCodec2657"]:c14(),["SharedCodec2658"]:c15(),["SharedCodec2659"]:c16(),["SharedCodec2660"]:c17(),["SharedCodec2662"]:c18(),["SharedCodec2663"]:c19(),["SharedCodec2664"]:c20(),["SharedCodec2716"]:c21(),["SharedCodec2717"]:c22(),["SharedCodec2718"]:c23(),["SharedCodec2719"]:c24()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePromotionApplicationMethodRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
