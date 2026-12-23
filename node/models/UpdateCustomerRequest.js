import { d9124 as c0, d9128 as c1, d9120 as c3, d9121 as c4, d9126 as c16 } from '../descriptors/data/411.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9088 as c2 } from '../descriptors/data/409.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8794 as c5, d8795 as c7 } from '../descriptors/data/392.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9089 as c6, d9090 as c13, d9091 as c14, d9092 as c15 } from '../descriptors/data/410.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8675 as c8, d8676 as c9, d8674 as c10 } from '../descriptors/data/385.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9138 as c11, d9139 as c12 } from '../descriptors/data/412.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8340 as c17 } from '../descriptors/data/353.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8340 as d8340 } from '../descriptors/data/353.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8340;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CustomerOnAccountRequest"]:c0(),["DocumentTaxIDRequest"]:c1(),["MarketingConsentRequest"]:c2(),["SharedCodec1876"]:c3(),["SharedCodec1877"]:c4(),["SharedCodec2"]:c5(),["SharedCodec2036"]:c6(),["SharedCodec3"]:c7(),["SharedCodec3355"]:c8(),["SharedCodec3356"]:c9(),["SharedCodec3357"]:c10(),["SharedCodec3362"]:c11(),["SharedCodec3363"]:c12(),["SharedCodec3364"]:c13(),["SharedCodec3365"]:c14(),["SharedCodec3366"]:c15(),["SharedCodec800"]:c16(),["UpdateCustomerRequest"]:c17()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateCustomerRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
