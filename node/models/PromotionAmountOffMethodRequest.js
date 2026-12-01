import { d8185 as c0 } from '../descriptors/data/359.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8536 as c1 } from '../descriptors/data/382.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d1694 as c2 } from '../descriptors/data/85.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10812 as c3, d10813 as c4, d10814 as c5, d10815 as c6, d10819 as c8, d10820 as c9, d10821 as c10, d10822 as c11, d10823 as c12 } from '../descriptors/data/514.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10637 as c7 } from '../descriptors/data/504.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10050 as c13 } from '../descriptors/data/468.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10051 as c14, d10052 as c15, d10053 as c16, d10054 as c17 } from '../descriptors/data/469.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10831 as c18, d10832 as c19, d10833 as c20, d10834 as c21 } from '../descriptors/data/515.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d1694 as d1694 } from '../descriptors/data/85.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1694;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["PlatformFeeMoney"]:c1(),["PromotionAmountOffMethodRequest"]:c2(),["PromotionRecurrenceRequest"]:c3(),["PromotionRuleGroupRequest"]:c4(),["PromotionRuleRequest"]:c5(),["PromotionRuleValueRequest"]:c6(),["SharedCodec2524"]:c7(),["SharedCodec2530"]:c8(),["SharedCodec2531"]:c9(),["SharedCodec2532"]:c10(),["SharedCodec2533"]:c11(),["SharedCodec2534"]:c12(),["SharedCodec2537"]:c13(),["SharedCodec2538"]:c14(),["SharedCodec2539"]:c15(),["SharedCodec2540"]:c16(),["SharedCodec2541"]:c17(),["SharedCodec2604"]:c18(),["SharedCodec2605"]:c19(),["SharedCodec2606"]:c20(),["SharedCodec2607"]:c21()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePromotionAmountOffMethodRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
