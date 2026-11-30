import { d381 as c0 } from '../descriptors/data/22.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8301 as c1 } from '../descriptors/data/369.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8171 as c2 } from '../descriptors/data/359.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8521 as c3 } from '../descriptors/data/382.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d10787 as c4, d10788 as c5, d10790 as c6, d10791 as c7, d10792 as c8, d10793 as c9, d10794 as c10, d10795 as c11, d10796 as c12, d10799 as c14, d10800 as c15, d10801 as c16, d10802 as c17, d10803 as c18, d10806 as c24, d10807 as c25, d10808 as c26 } from '../descriptors/data/513.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d10618 as c13 } from '../descriptors/data/503.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d10032 as c19, d10033 as c20, d10034 as c21, d10035 as c22, d10036 as c23 } from '../descriptors/data/468.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d10811 as c27, d10812 as c28, d10813 as c29, d10814 as c30 } from '../descriptors/data/514.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d381 as d381 } from '../descriptors/data/22.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d381;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreatePromotionRequest"]:c0(),["MetadataRequest"]:c1(),["MoneyValue"]:c2(),["PlatformFeeMoney"]:c3(),["PromotionApplicationMethodRequest"]:c4(),["PromotionCodeRequest"]:c5(),["PromotionCombinesWithRequest"]:c6(),["PromotionExclusivityRequest"]:c7(),["PromotionRecurrenceRequest"]:c8(),["PromotionRuleGroupRequest"]:c9(),["PromotionRuleRequest"]:c10(),["PromotionRuleValueRequest"]:c11(),["PromotionScheduleRequest"]:c12(),["SharedCodec2522"]:c13(),["SharedCodec2528"]:c14(),["SharedCodec2529"]:c15(),["SharedCodec2530"]:c16(),["SharedCodec2531"]:c17(),["SharedCodec2532"]:c18(),["SharedCodec2535"]:c19(),["SharedCodec2536"]:c20(),["SharedCodec2537"]:c21(),["SharedCodec2538"]:c22(),["SharedCodec2539"]:c23(),["SharedCodec2541"]:c24(),["SharedCodec2542"]:c25(),["SharedCodec2543"]:c26(),["SharedCodec2602"]:c27(),["SharedCodec2603"]:c28(),["SharedCodec2604"]:c29(),["SharedCodec2605"]:c30()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreatePromotionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
