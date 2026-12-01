import { d8185 as c0 } from '../descriptors/data/359.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8536 as c1 } from '../descriptors/data/382.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10806 as c2, d10813 as c3, d10814 as c4, d10815 as c5, d10817 as c6, d10818 as c7, d10819 as c8, d10820 as c9, d10821 as c10, d10822 as c11, d10823 as c12, d10824 as c13, d10825 as c14 } from '../descriptors/data/514.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10050 as c15 } from '../descriptors/data/468.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10051 as c16, d10052 as c17, d10053 as c18, d10054 as c19 } from '../descriptors/data/469.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10831 as c20, d10832 as c21, d10833 as c22, d10834 as c23 } from '../descriptors/data/515.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10806 as d10806 } from '../descriptors/data/514.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10806;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["PlatformFeeMoney"]:c1(),["PromotionApplicationMethodPatch"]:c2(),["PromotionRuleGroupRequest"]:c3(),["PromotionRuleRequest"]:c4(),["PromotionRuleValueRequest"]:c5(),["SharedCodec2528"]:c6(),["SharedCodec2529"]:c7(),["SharedCodec2530"]:c8(),["SharedCodec2531"]:c9(),["SharedCodec2532"]:c10(),["SharedCodec2533"]:c11(),["SharedCodec2534"]:c12(),["SharedCodec2535"]:c13(),["SharedCodec2536"]:c14(),["SharedCodec2537"]:c15(),["SharedCodec2538"]:c16(),["SharedCodec2539"]:c17(),["SharedCodec2540"]:c18(),["SharedCodec2541"]:c19(),["SharedCodec2604"]:c20(),["SharedCodec2605"]:c21(),["SharedCodec2606"]:c22(),["SharedCodec2607"]:c23()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePromotionApplicationMethodPatch(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
