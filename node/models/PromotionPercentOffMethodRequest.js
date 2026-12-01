import { d8185 as c0 } from '../descriptors/data/359.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d1718 as c1 } from '../descriptors/data/86.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10812 as c2, d10813 as c3, d10814 as c4, d10815 as c5, d10819 as c6, d10820 as c7, d10821 as c8, d10822 as c9, d10823 as c10 } from '../descriptors/data/514.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10050 as c11 } from '../descriptors/data/468.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10051 as c12, d10052 as c13, d10053 as c14, d10054 as c15 } from '../descriptors/data/469.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10831 as c16, d10832 as c17, d10833 as c18, d10834 as c19 } from '../descriptors/data/515.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d1718 as d1718 } from '../descriptors/data/86.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1718;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["PromotionPercentOffMethodRequest"]:c1(),["PromotionRecurrenceRequest"]:c2(),["PromotionRuleGroupRequest"]:c3(),["PromotionRuleRequest"]:c4(),["PromotionRuleValueRequest"]:c5(),["SharedCodec2530"]:c6(),["SharedCodec2531"]:c7(),["SharedCodec2532"]:c8(),["SharedCodec2533"]:c9(),["SharedCodec2534"]:c10(),["SharedCodec2537"]:c11(),["SharedCodec2538"]:c12(),["SharedCodec2539"]:c13(),["SharedCodec2540"]:c14(),["SharedCodec2541"]:c15(),["SharedCodec2604"]:c16(),["SharedCodec2605"]:c17(),["SharedCodec2606"]:c18(),["SharedCodec2607"]:c19()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePromotionPercentOffMethodRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
