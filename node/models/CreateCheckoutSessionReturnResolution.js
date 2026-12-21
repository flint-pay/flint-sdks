import { d8928 as c0, d8926 as c9, d8927 as c10 } from '../descriptors/data/400.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d282 as c1 } from '../descriptors/data/13.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8755 as c2, d8756 as c3, d8757 as c4, d8758 as c5, d8759 as c6, d8762 as c7, d8767 as c8, d8768 as c11, d8769 as c12, d8770 as c13 } from '../descriptors/data/390.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8773 as c14, d8774 as c15 } from '../descriptors/data/391.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8785 as c16, d8786 as c17 } from '../descriptors/data/392.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d282 as d282 } from '../descriptors/data/13.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d282;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CheckoutRedirectsRequest"]:c0(),["CreateCheckoutSessionReturnResolution"]:c1(),["SharedCodec398"]:c2(),["SharedCodec399"]:c3(),["SharedCodec400"]:c4(),["SharedCodec401"]:c5(),["SharedCodec402"]:c6(),["SharedCodec403"]:c7(),["SharedCodec404"]:c8(),["SharedCodec405"]:c9(),["SharedCodec406"]:c10(),["SharedCodec407"]:c11(),["SharedCodec408"]:c12(),["SharedCodec409"]:c13(),["SharedCodec412"]:c14(),["SharedCodec413"]:c15(),["SharedCodec424"]:c16(),["SharedCodec425"]:c17()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateCheckoutSessionReturnResolution(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
