import { d8180 as c0 } from '../descriptors/data/359.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8530 as c1 } from '../descriptors/data/382.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10797 as c2, d10804 as c3, d10805 as c4, d10806 as c5, d10808 as c6, d10809 as c7, d10810 as c8, d10811 as c9, d10812 as c10, d10813 as c11, d10814 as c12, d10815 as c13, d10816 as c14 } from '../descriptors/data/513.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10041 as c15, d10042 as c16, d10043 as c17, d10044 as c18, d10045 as c19 } from '../descriptors/data/468.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10822 as c20, d10823 as c21, d10824 as c22, d10825 as c23 } from '../descriptors/data/514.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10797 as d10797 } from '../descriptors/data/513.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10797;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["PlatformFeeMoney"]:c1(),["PromotionApplicationMethodPatch"]:c2(),["PromotionRuleGroupRequest"]:c3(),["PromotionRuleRequest"]:c4(),["PromotionRuleValueRequest"]:c5(),["SharedCodec2526"]:c6(),["SharedCodec2527"]:c7(),["SharedCodec2528"]:c8(),["SharedCodec2529"]:c9(),["SharedCodec2530"]:c10(),["SharedCodec2531"]:c11(),["SharedCodec2532"]:c12(),["SharedCodec2533"]:c13(),["SharedCodec2534"]:c14(),["SharedCodec2535"]:c15(),["SharedCodec2536"]:c16(),["SharedCodec2537"]:c17(),["SharedCodec2538"]:c18(),["SharedCodec2539"]:c19(),["SharedCodec2602"]:c20(),["SharedCodec2603"]:c21(),["SharedCodec2604"]:c22(),["SharedCodec2605"]:c23()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePromotionApplicationMethodPatch(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
