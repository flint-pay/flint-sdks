import { d381 as c0 } from '../descriptors/data/22.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8310 as c1 } from '../descriptors/data/369.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8180 as c2 } from '../descriptors/data/359.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8530 as c3 } from '../descriptors/data/382.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10798 as c4, d10799 as c5, d10801 as c6, d10802 as c7, d10803 as c8, d10804 as c9, d10805 as c10, d10806 as c11, d10807 as c12, d10810 as c14, d10811 as c15, d10812 as c16, d10813 as c17, d10814 as c18, d10817 as c24, d10818 as c25, d10819 as c26 } from '../descriptors/data/513.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10628 as c13 } from '../descriptors/data/503.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10041 as c19, d10042 as c20, d10043 as c21, d10044 as c22, d10045 as c23 } from '../descriptors/data/468.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10822 as c27, d10823 as c28, d10824 as c29, d10825 as c30 } from '../descriptors/data/514.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d381 as d381 } from '../descriptors/data/22.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d381;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreatePromotionRequest"]:c0(),["MetadataRequest"]:c1(),["MoneyValue"]:c2(),["PlatformFeeMoney"]:c3(),["PromotionApplicationMethodRequest"]:c4(),["PromotionCodeRequest"]:c5(),["PromotionCombinesWithRequest"]:c6(),["PromotionExclusivityRequest"]:c7(),["PromotionRecurrenceRequest"]:c8(),["PromotionRuleGroupRequest"]:c9(),["PromotionRuleRequest"]:c10(),["PromotionRuleValueRequest"]:c11(),["PromotionScheduleRequest"]:c12(),["SharedCodec2522"]:c13(),["SharedCodec2528"]:c14(),["SharedCodec2529"]:c15(),["SharedCodec2530"]:c16(),["SharedCodec2531"]:c17(),["SharedCodec2532"]:c18(),["SharedCodec2535"]:c19(),["SharedCodec2536"]:c20(),["SharedCodec2537"]:c21(),["SharedCodec2538"]:c22(),["SharedCodec2539"]:c23(),["SharedCodec2541"]:c24(),["SharedCodec2542"]:c25(),["SharedCodec2543"]:c26(),["SharedCodec2602"]:c27(),["SharedCodec2603"]:c28(),["SharedCodec2604"]:c29(),["SharedCodec2605"]:c30()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreatePromotionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
