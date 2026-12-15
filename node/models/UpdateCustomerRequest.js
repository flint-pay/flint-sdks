import { d9110 as c0, d9114 as c1, d9106 as c3, d9107 as c4, d9112 as c16 } from '../descriptors/data/411.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9074 as c2 } from '../descriptors/data/409.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8781 as c5, d8782 as c7 } from '../descriptors/data/393.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9075 as c6, d9076 as c13, d9077 as c14, d9078 as c15 } from '../descriptors/data/410.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8662 as c8, d8663 as c9, d8661 as c10 } from '../descriptors/data/385.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9124 as c11, d9125 as c12 } from '../descriptors/data/412.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8327 as c17 } from '../descriptors/data/352.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8327 as d8327 } from '../descriptors/data/352.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8327;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CustomerOnAccountRequest"]:c0(),["DocumentTaxIDRequest"]:c1(),["MarketingConsentRequest"]:c2(),["SharedCodec1859"]:c3(),["SharedCodec1860"]:c4(),["SharedCodec2"]:c5(),["SharedCodec2021"]:c6(),["SharedCodec3"]:c7(),["SharedCodec3324"]:c8(),["SharedCodec3325"]:c9(),["SharedCodec3326"]:c10(),["SharedCodec3331"]:c11(),["SharedCodec3332"]:c12(),["SharedCodec3333"]:c13(),["SharedCodec3334"]:c14(),["SharedCodec3335"]:c15(),["SharedCodec782"]:c16(),["UpdateCustomerRequest"]:c17()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateCustomerRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
