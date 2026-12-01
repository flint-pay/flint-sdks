import { d8180 as c0 } from '../descriptors/data/359.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8530 as c1 } from '../descriptors/data/382.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10797 as c2, d10800 as c3, d10804 as c4, d10805 as c5, d10806 as c6, d10808 as c7, d10809 as c8, d10810 as c9, d10811 as c10, d10812 as c11, d10813 as c12, d10814 as c13, d10815 as c14, d10816 as c15 } from '../descriptors/data/513.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10041 as c16, d10042 as c17, d10043 as c18, d10044 as c19, d10045 as c20 } from '../descriptors/data/468.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10822 as c21, d10823 as c22, d10824 as c23, d10825 as c24, d10826 as c27, d10827 as c28, d10828 as c29, d10829 as c30, d10830 as c31, d10831 as c32 } from '../descriptors/data/514.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8311 as c25 } from '../descriptors/data/369.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8418 as c26 } from '../descriptors/data/376.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8040 as c33 } from '../descriptors/data/343.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8040 as d8040 } from '../descriptors/data/343.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8040;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["PlatformFeeMoney"]:c1(),["PromotionApplicationMethodPatch"]:c2(),["PromotionCombinesWithPatch"]:c3(),["PromotionRuleGroupRequest"]:c4(),["PromotionRuleRequest"]:c5(),["PromotionRuleValueRequest"]:c6(),["SharedCodec2526"]:c7(),["SharedCodec2527"]:c8(),["SharedCodec2528"]:c9(),["SharedCodec2529"]:c10(),["SharedCodec2530"]:c11(),["SharedCodec2531"]:c12(),["SharedCodec2532"]:c13(),["SharedCodec2533"]:c14(),["SharedCodec2534"]:c15(),["SharedCodec2535"]:c16(),["SharedCodec2536"]:c17(),["SharedCodec2537"]:c18(),["SharedCodec2538"]:c19(),["SharedCodec2539"]:c20(),["SharedCodec2602"]:c21(),["SharedCodec2603"]:c22(),["SharedCodec2604"]:c23(),["SharedCodec2605"]:c24(),["SharedCodec3194"]:c25(),["SharedCodec3197"]:c26(),["SharedCodec3293"]:c27(),["SharedCodec3294"]:c28(),["SharedCodec3295"]:c29(),["SharedCodec3296"]:c30(),["SharedCodec3297"]:c31(),["SharedCodec3298"]:c32(),["UpdatePromotionRequest"]:c33()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdatePromotionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
