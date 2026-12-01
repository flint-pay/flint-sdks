import { d8180 as c0 } from '../descriptors/data/359.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10804 as c1, d10805 as c2, d10806 as c3, d10810 as c4, d10811 as c5, d10812 as c6, d10813 as c7, d10814 as c8 } from '../descriptors/data/513.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10822 as c9, d10823 as c10, d10824 as c11, d10825 as c12 } from '../descriptors/data/514.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10804 as d10804 } from '../descriptors/data/513.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10804;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["PromotionRuleGroupRequest"]:c1(),["PromotionRuleRequest"]:c2(),["PromotionRuleValueRequest"]:c3(),["SharedCodec2528"]:c4(),["SharedCodec2529"]:c5(),["SharedCodec2530"]:c6(),["SharedCodec2531"]:c7(),["SharedCodec2532"]:c8(),["SharedCodec2602"]:c9(),["SharedCodec2603"]:c10(),["SharedCodec2604"]:c11(),["SharedCodec2605"]:c12()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePromotionRuleGroupRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
