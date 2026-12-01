import { d8180 as c0 } from '../descriptors/data/359.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8530 as c1 } from '../descriptors/data/382.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10798 as c2, d10803 as c3, d10804 as c4, d10805 as c5, d10806 as c6, d10810 as c8, d10811 as c9, d10812 as c10, d10813 as c11, d10814 as c12, d10817 as c18, d10818 as c19, d10819 as c20 } from '../descriptors/data/513.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10628 as c7 } from '../descriptors/data/503.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10041 as c13, d10042 as c14, d10043 as c15, d10044 as c16, d10045 as c17 } from '../descriptors/data/468.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10822 as c21, d10823 as c22, d10824 as c23, d10825 as c24 } from '../descriptors/data/514.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10798 as d10798 } from '../descriptors/data/513.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10798;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["PlatformFeeMoney"]:c1(),["PromotionApplicationMethodRequest"]:c2(),["PromotionRecurrenceRequest"]:c3(),["PromotionRuleGroupRequest"]:c4(),["PromotionRuleRequest"]:c5(),["PromotionRuleValueRequest"]:c6(),["SharedCodec2522"]:c7(),["SharedCodec2528"]:c8(),["SharedCodec2529"]:c9(),["SharedCodec2530"]:c10(),["SharedCodec2531"]:c11(),["SharedCodec2532"]:c12(),["SharedCodec2535"]:c13(),["SharedCodec2536"]:c14(),["SharedCodec2537"]:c15(),["SharedCodec2538"]:c16(),["SharedCodec2539"]:c17(),["SharedCodec2541"]:c18(),["SharedCodec2542"]:c19(),["SharedCodec2543"]:c20(),["SharedCodec2602"]:c21(),["SharedCodec2603"]:c22(),["SharedCodec2604"]:c23(),["SharedCodec2605"]:c24()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePromotionApplicationMethodRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
