import { d8171 as c0 } from '../descriptors/data/359.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8521 as c1 } from '../descriptors/data/382.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d10786 as c2, d10789 as c3, d10793 as c4, d10794 as c5, d10795 as c6, d10797 as c7, d10798 as c8, d10799 as c9, d10800 as c10, d10801 as c11, d10802 as c12, d10803 as c13, d10804 as c14, d10805 as c15 } from '../descriptors/data/513.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d10032 as c16, d10033 as c17, d10034 as c18, d10035 as c19, d10036 as c20 } from '../descriptors/data/468.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d10811 as c21, d10812 as c22, d10813 as c23, d10814 as c24, d10815 as c27, d10816 as c28, d10817 as c29, d10818 as c30, d10819 as c31, d10820 as c32 } from '../descriptors/data/514.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8302 as c25 } from '../descriptors/data/369.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8409 as c26 } from '../descriptors/data/376.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8031 as c33 } from '../descriptors/data/342.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8031 as d8031 } from '../descriptors/data/342.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8031;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["PlatformFeeMoney"]:c1(),["PromotionApplicationMethodPatch"]:c2(),["PromotionCombinesWithPatch"]:c3(),["PromotionRuleGroupRequest"]:c4(),["PromotionRuleRequest"]:c5(),["PromotionRuleValueRequest"]:c6(),["SharedCodec2526"]:c7(),["SharedCodec2527"]:c8(),["SharedCodec2528"]:c9(),["SharedCodec2529"]:c10(),["SharedCodec2530"]:c11(),["SharedCodec2531"]:c12(),["SharedCodec2532"]:c13(),["SharedCodec2533"]:c14(),["SharedCodec2534"]:c15(),["SharedCodec2535"]:c16(),["SharedCodec2536"]:c17(),["SharedCodec2537"]:c18(),["SharedCodec2538"]:c19(),["SharedCodec2539"]:c20(),["SharedCodec2602"]:c21(),["SharedCodec2603"]:c22(),["SharedCodec2604"]:c23(),["SharedCodec2605"]:c24(),["SharedCodec3194"]:c25(),["SharedCodec3197"]:c26(),["SharedCodec3293"]:c27(),["SharedCodec3294"]:c28(),["SharedCodec3295"]:c29(),["SharedCodec3296"]:c30(),["SharedCodec3297"]:c31(),["SharedCodec3298"]:c32(),["UpdatePromotionRequest"]:c33()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdatePromotionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
