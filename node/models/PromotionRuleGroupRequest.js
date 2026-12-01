import { d8185 as c0 } from '../descriptors/data/359.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10813 as c1, d10814 as c2, d10815 as c3, d10819 as c4, d10820 as c5, d10821 as c6, d10822 as c7, d10823 as c8 } from '../descriptors/data/514.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10831 as c9, d10832 as c10, d10833 as c11, d10834 as c12 } from '../descriptors/data/515.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10813 as d10813 } from '../descriptors/data/514.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10813;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["PromotionRuleGroupRequest"]:c1(),["PromotionRuleRequest"]:c2(),["PromotionRuleValueRequest"]:c3(),["SharedCodec2530"]:c4(),["SharedCodec2531"]:c5(),["SharedCodec2532"]:c6(),["SharedCodec2533"]:c7(),["SharedCodec2534"]:c8(),["SharedCodec2604"]:c9(),["SharedCodec2605"]:c10(),["SharedCodec2606"]:c11(),["SharedCodec2607"]:c12()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePromotionRuleGroupRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
