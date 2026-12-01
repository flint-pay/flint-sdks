import { d8185 as c0 } from '../descriptors/data/359.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8536 as c1 } from '../descriptors/data/382.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10806 as c2, d10809 as c3, d10813 as c4, d10814 as c5, d10815 as c6, d10817 as c7, d10818 as c8, d10819 as c9, d10820 as c10, d10821 as c11, d10822 as c12, d10823 as c13, d10824 as c14, d10825 as c15 } from '../descriptors/data/514.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10050 as c16 } from '../descriptors/data/468.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10051 as c17, d10052 as c18, d10053 as c19, d10054 as c20 } from '../descriptors/data/469.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10831 as c21, d10832 as c22, d10833 as c23, d10834 as c24, d10835 as c27, d10836 as c28, d10837 as c29, d10838 as c30, d10839 as c31, d10840 as c32 } from '../descriptors/data/515.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8316 as c25 } from '../descriptors/data/369.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8423 as c26 } from '../descriptors/data/376.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8045 as c33 } from '../descriptors/data/343.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8045 as d8045 } from '../descriptors/data/343.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8045;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["PlatformFeeMoney"]:c1(),["PromotionApplicationMethodPatch"]:c2(),["PromotionCombinesWithPatch"]:c3(),["PromotionRuleGroupRequest"]:c4(),["PromotionRuleRequest"]:c5(),["PromotionRuleValueRequest"]:c6(),["SharedCodec2528"]:c7(),["SharedCodec2529"]:c8(),["SharedCodec2530"]:c9(),["SharedCodec2531"]:c10(),["SharedCodec2532"]:c11(),["SharedCodec2533"]:c12(),["SharedCodec2534"]:c13(),["SharedCodec2535"]:c14(),["SharedCodec2536"]:c15(),["SharedCodec2537"]:c16(),["SharedCodec2538"]:c17(),["SharedCodec2539"]:c18(),["SharedCodec2540"]:c19(),["SharedCodec2541"]:c20(),["SharedCodec2604"]:c21(),["SharedCodec2605"]:c22(),["SharedCodec2606"]:c23(),["SharedCodec2607"]:c24(),["SharedCodec3196"]:c25(),["SharedCodec3199"]:c26(),["SharedCodec3295"]:c27(),["SharedCodec3296"]:c28(),["SharedCodec3297"]:c29(),["SharedCodec3298"]:c30(),["SharedCodec3299"]:c31(),["SharedCodec3300"]:c32(),["UpdatePromotionRequest"]:c33()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdatePromotionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
