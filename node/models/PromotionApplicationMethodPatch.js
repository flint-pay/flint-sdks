import { d8171 as c0 } from '../descriptors/data/359.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8521 as c1 } from '../descriptors/data/382.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d10786 as c2, d10793 as c3, d10794 as c4, d10795 as c5, d10797 as c6, d10798 as c7, d10799 as c8, d10800 as c9, d10801 as c10, d10802 as c11, d10803 as c12, d10804 as c13, d10805 as c14 } from '../descriptors/data/513.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d10032 as c15, d10033 as c16, d10034 as c17, d10035 as c18, d10036 as c19 } from '../descriptors/data/468.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d10811 as c20, d10812 as c21, d10813 as c22, d10814 as c23 } from '../descriptors/data/514.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d10786 as d10786 } from '../descriptors/data/513.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10786;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["PlatformFeeMoney"]:c1(),["PromotionApplicationMethodPatch"]:c2(),["PromotionRuleGroupRequest"]:c3(),["PromotionRuleRequest"]:c4(),["PromotionRuleValueRequest"]:c5(),["SharedCodec2526"]:c6(),["SharedCodec2527"]:c7(),["SharedCodec2528"]:c8(),["SharedCodec2529"]:c9(),["SharedCodec2530"]:c10(),["SharedCodec2531"]:c11(),["SharedCodec2532"]:c12(),["SharedCodec2533"]:c13(),["SharedCodec2534"]:c14(),["SharedCodec2535"]:c15(),["SharedCodec2536"]:c16(),["SharedCodec2537"]:c17(),["SharedCodec2538"]:c18(),["SharedCodec2539"]:c19(),["SharedCodec2602"]:c20(),["SharedCodec2603"]:c21(),["SharedCodec2604"]:c22(),["SharedCodec2605"]:c23()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePromotionApplicationMethodPatch(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
