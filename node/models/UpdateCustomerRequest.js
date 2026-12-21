import { d9139 as c0, d9143 as c1, d9135 as c3, d9136 as c4, d9141 as c16 } from '../descriptors/data/412.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d9103 as c2 } from '../descriptors/data/410.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8809 as c5, d8810 as c7 } from '../descriptors/data/393.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d9104 as c6, d9105 as c13, d9106 as c14, d9107 as c15 } from '../descriptors/data/411.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8690 as c8, d8691 as c9, d8689 as c10 } from '../descriptors/data/386.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d9153 as c11, d9154 as c12 } from '../descriptors/data/413.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8357 as c17 } from '../descriptors/data/354.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8357 as d8357 } from '../descriptors/data/354.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8357;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CustomerOnAccountRequest"]:c0(),["DocumentTaxIDRequest"]:c1(),["MarketingConsentRequest"]:c2(),["SharedCodec1877"]:c3(),["SharedCodec1878"]:c4(),["SharedCodec2"]:c5(),["SharedCodec2038"]:c6(),["SharedCodec3"]:c7(),["SharedCodec3359"]:c8(),["SharedCodec3360"]:c9(),["SharedCodec3361"]:c10(),["SharedCodec3366"]:c11(),["SharedCodec3367"]:c12(),["SharedCodec3368"]:c13(),["SharedCodec3369"]:c14(),["SharedCodec3370"]:c15(),["SharedCodec800"]:c16(),["UpdateCustomerRequest"]:c17()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateCustomerRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
