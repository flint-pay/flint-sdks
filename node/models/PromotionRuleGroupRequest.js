import { d8171 as c0 } from '../descriptors/data/359.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d10793 as c1, d10794 as c2, d10795 as c3, d10799 as c4, d10800 as c5, d10801 as c6, d10802 as c7, d10803 as c8 } from '../descriptors/data/513.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d10811 as c9, d10812 as c10, d10813 as c11, d10814 as c12 } from '../descriptors/data/514.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d10793 as d10793 } from '../descriptors/data/513.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10793;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["PromotionRuleGroupRequest"]:c1(),["PromotionRuleRequest"]:c2(),["PromotionRuleValueRequest"]:c3(),["SharedCodec2528"]:c4(),["SharedCodec2529"]:c5(),["SharedCodec2530"]:c6(),["SharedCodec2531"]:c7(),["SharedCodec2532"]:c8(),["SharedCodec2602"]:c9(),["SharedCodec2603"]:c10(),["SharedCodec2604"]:c11(),["SharedCodec2605"]:c12()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePromotionRuleGroupRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
