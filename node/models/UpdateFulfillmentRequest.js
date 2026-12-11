import { d8747 as c0, d8745 as c3, d8746 as c4, d8744 as c6 } from '../descriptors/data/391.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d9071 as c1, d9072 as c2 } from '../descriptors/data/409.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d8636 as c5 } from '../descriptors/data/383.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d9597 as c7, d9598 as c8, d9599 as c9, d9600 as c10, d9601 as c11, d9602 as c12 } from '../descriptors/data/439.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d9603 as c13, d9604 as c14, d9605 as c15, d9606 as c16 } from '../descriptors/data/440.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d8311 as c17 } from '../descriptors/data/351.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d8311 as d8311 } from '../descriptors/data/351.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8311;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddressRequest"]:c0(),["SharedCodec1847"]:c1(),["SharedCodec1848"]:c2(),["SharedCodec2"]:c3(),["SharedCodec3"]:c4(),["SharedCodec3308"]:c5(),["SharedCodec3311"]:c6(),["SharedCodec3327"]:c7(),["SharedCodec3328"]:c8(),["SharedCodec3329"]:c9(),["SharedCodec3330"]:c10(),["SharedCodec3331"]:c11(),["SharedCodec3332"]:c12(),["SharedCodec3333"]:c13(),["SharedCodec3334"]:c14(),["SharedCodec3335"]:c15(),["SharedCodec3336"]:c16(),["UpdateFulfillmentRequest"]:c17()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateFulfillmentRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
