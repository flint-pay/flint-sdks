import { d8171 as c0 } from '../descriptors/data/359.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d1717 as c1 } from '../descriptors/data/86.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d10792 as c2, d10793 as c3, d10794 as c4, d10795 as c5, d10799 as c6, d10800 as c7, d10801 as c8, d10802 as c9, d10803 as c10 } from '../descriptors/data/513.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d10032 as c11, d10033 as c12, d10034 as c13, d10035 as c14, d10036 as c15 } from '../descriptors/data/468.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d10811 as c16, d10812 as c17, d10813 as c18, d10814 as c19 } from '../descriptors/data/514.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d1717 as d1717 } from '../descriptors/data/86.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1717;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["PromotionPercentOffMethodRequest"]:c1(),["PromotionRecurrenceRequest"]:c2(),["PromotionRuleGroupRequest"]:c3(),["PromotionRuleRequest"]:c4(),["PromotionRuleValueRequest"]:c5(),["SharedCodec2528"]:c6(),["SharedCodec2529"]:c7(),["SharedCodec2530"]:c8(),["SharedCodec2531"]:c9(),["SharedCodec2532"]:c10(),["SharedCodec2535"]:c11(),["SharedCodec2536"]:c12(),["SharedCodec2537"]:c13(),["SharedCodec2538"]:c14(),["SharedCodec2539"]:c15(),["SharedCodec2602"]:c16(),["SharedCodec2603"]:c17(),["SharedCodec2604"]:c18(),["SharedCodec2605"]:c19()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePromotionPercentOffMethodRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
