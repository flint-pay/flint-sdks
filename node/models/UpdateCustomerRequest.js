import { d9075 as c0, d9079 as c1, d9071 as c3, d9072 as c4, d9077 as c16 } from '../descriptors/data/409.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d9039 as c2 } from '../descriptors/data/407.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d8745 as c5, d8746 as c7 } from '../descriptors/data/391.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d9040 as c6, d9041 as c13, d9042 as c14, d9043 as c15 } from '../descriptors/data/408.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d8637 as c8, d8638 as c9, d8636 as c10 } from '../descriptors/data/383.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d9089 as c11, d9090 as c12 } from '../descriptors/data/410.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d8302 as c17 } from '../descriptors/data/350.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d8302 as d8302 } from '../descriptors/data/350.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8302;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CustomerOnAccountRequest"]:c0(),["DocumentTaxIDRequest"]:c1(),["MarketingConsentRequest"]:c2(),["SharedCodec1847"]:c3(),["SharedCodec1848"]:c4(),["SharedCodec2"]:c5(),["SharedCodec2009"]:c6(),["SharedCodec3"]:c7(),["SharedCodec3306"]:c8(),["SharedCodec3307"]:c9(),["SharedCodec3308"]:c10(),["SharedCodec3313"]:c11(),["SharedCodec3314"]:c12(),["SharedCodec3315"]:c13(),["SharedCodec3316"]:c14(),["SharedCodec3317"]:c15(),["SharedCodec770"]:c16(),["UpdateCustomerRequest"]:c17()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateCustomerRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
