import { d432 as c0 } from '../descriptors/data/25.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11539 as c1, d11540 as c7, d11541 as c8, d11542 as c9, d11543 as c10, d11544 as c11, d11545 as c12 } from '../descriptors/data/553.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11445 as c2, d11448 as c4, d11449 as c5, d11450 as c6 } from '../descriptors/data/547.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11555 as c3 } from '../descriptors/data/554.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9872 as c13 } from '../descriptors/data/454.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d432 as d432 } from '../descriptors/data/25.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d432;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateReturnReceiptRequest"]:c0(),["ReturnReceiptLineItemRequest"]:c1(),["ReturnSourceSystemRequest"]:c2(),["ReturnUnverifiedItem"]:c3(),["SharedCodec2954"]:c4(),["SharedCodec2955"]:c5(),["SharedCodec2956"]:c6(),["SharedCodec3033"]:c7(),["SharedCodec3034"]:c8(),["SharedCodec3035"]:c9(),["SharedCodec3040"]:c10(),["SharedCodec3041"]:c11(),["SharedCodec3042"]:c12(),["SharedCodec513"]:c13()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateReturnReceiptRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
