import { d381 as c0 } from '../descriptors/data/22.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8315 as c1 } from '../descriptors/data/369.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8185 as c2 } from '../descriptors/data/359.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8536 as c3 } from '../descriptors/data/382.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10807 as c4, d10808 as c5, d10810 as c6, d10811 as c7, d10812 as c8, d10813 as c9, d10814 as c10, d10815 as c11, d10816 as c12, d10819 as c14, d10820 as c15, d10821 as c16, d10822 as c17, d10823 as c18, d10826 as c24, d10827 as c25, d10828 as c26 } from '../descriptors/data/514.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10637 as c13 } from '../descriptors/data/504.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10050 as c19 } from '../descriptors/data/468.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10051 as c20, d10052 as c21, d10053 as c22, d10054 as c23 } from '../descriptors/data/469.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10831 as c27, d10832 as c28, d10833 as c29, d10834 as c30 } from '../descriptors/data/515.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d381 as d381 } from '../descriptors/data/22.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d381;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreatePromotionRequest"]:c0(),["MetadataRequest"]:c1(),["MoneyValue"]:c2(),["PlatformFeeMoney"]:c3(),["PromotionApplicationMethodRequest"]:c4(),["PromotionCodeRequest"]:c5(),["PromotionCombinesWithRequest"]:c6(),["PromotionExclusivityRequest"]:c7(),["PromotionRecurrenceRequest"]:c8(),["PromotionRuleGroupRequest"]:c9(),["PromotionRuleRequest"]:c10(),["PromotionRuleValueRequest"]:c11(),["PromotionScheduleRequest"]:c12(),["SharedCodec2524"]:c13(),["SharedCodec2530"]:c14(),["SharedCodec2531"]:c15(),["SharedCodec2532"]:c16(),["SharedCodec2533"]:c17(),["SharedCodec2534"]:c18(),["SharedCodec2537"]:c19(),["SharedCodec2538"]:c20(),["SharedCodec2539"]:c21(),["SharedCodec2540"]:c22(),["SharedCodec2541"]:c23(),["SharedCodec2543"]:c24(),["SharedCodec2544"]:c25(),["SharedCodec2545"]:c26(),["SharedCodec2604"]:c27(),["SharedCodec2605"]:c28(),["SharedCodec2606"]:c29(),["SharedCodec2607"]:c30()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreatePromotionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
