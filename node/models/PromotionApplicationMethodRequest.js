import { d8171 as c0 } from '../descriptors/data/359.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8521 as c1 } from '../descriptors/data/382.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d10787 as c2, d10792 as c3, d10793 as c4, d10794 as c5, d10795 as c6, d10799 as c8, d10800 as c9, d10801 as c10, d10802 as c11, d10803 as c12, d10806 as c18, d10807 as c19, d10808 as c20 } from '../descriptors/data/513.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d10618 as c7 } from '../descriptors/data/503.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d10032 as c13, d10033 as c14, d10034 as c15, d10035 as c16, d10036 as c17 } from '../descriptors/data/468.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d10811 as c21, d10812 as c22, d10813 as c23, d10814 as c24 } from '../descriptors/data/514.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d10787 as d10787 } from '../descriptors/data/513.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10787;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["PlatformFeeMoney"]:c1(),["PromotionApplicationMethodRequest"]:c2(),["PromotionRecurrenceRequest"]:c3(),["PromotionRuleGroupRequest"]:c4(),["PromotionRuleRequest"]:c5(),["PromotionRuleValueRequest"]:c6(),["SharedCodec2522"]:c7(),["SharedCodec2528"]:c8(),["SharedCodec2529"]:c9(),["SharedCodec2530"]:c10(),["SharedCodec2531"]:c11(),["SharedCodec2532"]:c12(),["SharedCodec2535"]:c13(),["SharedCodec2536"]:c14(),["SharedCodec2537"]:c15(),["SharedCodec2538"]:c16(),["SharedCodec2539"]:c17(),["SharedCodec2541"]:c18(),["SharedCodec2542"]:c19(),["SharedCodec2543"]:c20(),["SharedCodec2602"]:c21(),["SharedCodec2603"]:c22(),["SharedCodec2604"]:c23(),["SharedCodec2605"]:c24()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePromotionApplicationMethodRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
