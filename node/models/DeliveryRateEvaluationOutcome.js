import { d707 as c0 } from '../descriptors/data/39.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d714 as c1 } from '../descriptors/data/40.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8185 as c2 } from '../descriptors/data/359.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d2047 as c3, d2048 as c4, d2049 as c5, d2050 as c6, d2051 as c7, d2052 as c8 } from '../descriptors/data/101.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9067 as c9 } from '../descriptors/data/411.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9069 as c10, d9070 as c11, d9073 as c12 } from '../descriptors/data/412.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d707 as d707 } from '../descriptors/data/39.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d707;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["DeliveryRateEvaluationOutcome"]:c0(),["DeliveryRateEvaluationWindow"]:c1(),["MoneyValue"]:c2(),["SharedCodec1104"]:c3(),["SharedCodec1105"]:c4(),["SharedCodec1106"]:c5(),["SharedCodec1107"]:c6(),["SharedCodec1108"]:c7(),["SharedCodec1109"]:c8(),["SharedCodec195"]:c9(),["SharedCodec197"]:c10(),["SharedCodec198"]:c11(),["SharedCodec201"]:c12()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeDeliveryRateEvaluationOutcome(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
