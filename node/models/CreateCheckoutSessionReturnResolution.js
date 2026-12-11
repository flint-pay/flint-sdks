import { d8862 as c0 } from '../descriptors/data/398.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d272 as c1 } from '../descriptors/data/13.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d8859 as c2, d8860 as c3, d8861 as c4 } from '../descriptors/data/397.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d8695 as c5, d8696 as c6, d8697 as c7 } from '../descriptors/data/387.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d8700 as c8, d8701 as c9 } from '../descriptors/data/388.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d8713 as c10, d8714 as c11 } from '../descriptors/data/389.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d272 as d272 } from '../descriptors/data/13.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d272;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CheckoutRedirectsRequest"]:c0(),["CreateCheckoutSessionReturnResolution"]:c1(),["SharedCodec377"]:c2(),["SharedCodec378"]:c3(),["SharedCodec379"]:c4(),["SharedCodec380"]:c5(),["SharedCodec381"]:c6(),["SharedCodec382"]:c7(),["SharedCodec385"]:c8(),["SharedCodec386"]:c9(),["SharedCodec397"]:c10(),["SharedCodec398"]:c11()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateCheckoutSessionReturnResolution(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
