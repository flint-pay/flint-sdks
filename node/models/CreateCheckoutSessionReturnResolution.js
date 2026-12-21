import { d8934 as c0, d8932 as c9, d8933 as c10 } from '../descriptors/data/401.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d282 as c1 } from '../descriptors/data/13.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8761 as c2, d8762 as c3, d8763 as c4, d8764 as c5, d8765 as c6, d8767 as c7, d8773 as c8, d8774 as c11, d8775 as c12, d8776 as c13 } from '../descriptors/data/391.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8779 as c14, d8780 as c15 } from '../descriptors/data/392.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8791 as c16, d8792 as c17 } from '../descriptors/data/393.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d282 as d282 } from '../descriptors/data/13.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d282;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CheckoutRedirectsRequest"]:c0(),["CreateCheckoutSessionReturnResolution"]:c1(),["SharedCodec398"]:c2(),["SharedCodec399"]:c3(),["SharedCodec400"]:c4(),["SharedCodec401"]:c5(),["SharedCodec402"]:c6(),["SharedCodec403"]:c7(),["SharedCodec404"]:c8(),["SharedCodec405"]:c9(),["SharedCodec406"]:c10(),["SharedCodec407"]:c11(),["SharedCodec408"]:c12(),["SharedCodec409"]:c13(),["SharedCodec412"]:c14(),["SharedCodec413"]:c15(),["SharedCodec424"]:c16(),["SharedCodec425"]:c17()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateCheckoutSessionReturnResolution(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
