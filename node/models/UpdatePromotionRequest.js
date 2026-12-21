import { d8552 as c0 } from '../descriptors/data/376.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8922 as c1 } from '../descriptors/data/400.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d11321 as c2 } from '../descriptors/data/541.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d11324 as c3, d11329 as c13, d11330 as c14, d11331 as c15, d11337 as c27, d11338 as c28, d11339 as c29, d11340 as c30, d11341 as c31, d11342 as c32 } from '../descriptors/data/542.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d10253 as c4, d10254 as c5, d10255 as c6, d10256 as c7, d10257 as c8, d10258 as c9 } from '../descriptors/data/473.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d10259 as c10, d10260 as c11, d10261 as c12, d10262 as c21, d10263 as c22, d10264 as c23, d10265 as c24 } from '../descriptors/data/474.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d10557 as c16, d10558 as c17, d10559 as c18, d10560 as c19, d10561 as c20 } from '../descriptors/data/495.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8689 as c25 } from '../descriptors/data/386.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8808 as c26 } from '../descriptors/data/393.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8406 as c33 } from '../descriptors/data/358.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8406 as d8406 } from '../descriptors/data/358.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8406;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["PlatformFeeMoney"]:c1(),["PromotionApplicationMethodPatch"]:c2(),["PromotionCombinesWithPatch"]:c3(),["PromotionRuleGroupRequest"]:c4(),["PromotionRuleRequest"]:c5(),["PromotionRuleValueRequest"]:c6(),["SharedCodec1958"]:c7(),["SharedCodec1959"]:c8(),["SharedCodec1960"]:c9(),["SharedCodec1961"]:c10(),["SharedCodec1962"]:c11(),["SharedCodec1963"]:c12(),["SharedCodec2701"]:c13(),["SharedCodec2702"]:c14(),["SharedCodec2703"]:c15(),["SharedCodec2704"]:c16(),["SharedCodec2705"]:c17(),["SharedCodec2706"]:c18(),["SharedCodec2707"]:c19(),["SharedCodec2708"]:c20(),["SharedCodec2763"]:c21(),["SharedCodec2764"]:c22(),["SharedCodec2765"]:c23(),["SharedCodec2766"]:c24(),["SharedCodec3361"]:c25(),["SharedCodec3364"]:c26(),["SharedCodec3464"]:c27(),["SharedCodec3465"]:c28(),["SharedCodec3466"]:c29(),["SharedCodec3467"]:c30(),["SharedCodec3468"]:c31(),["SharedCodec3469"]:c32(),["UpdatePromotionRequest"]:c33()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdatePromotionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
