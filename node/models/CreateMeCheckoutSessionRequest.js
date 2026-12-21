import { d8934 as c0, d8932 as c2, d8933 as c3 } from '../descriptors/data/401.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d362 as c1 } from '../descriptors/data/19.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10487 as c4, d10488 as c5, d10489 as c6, d10490 as c7, d10491 as c8, d10492 as c9 } from '../descriptors/data/491.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d362 as d362 } from '../descriptors/data/19.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d362;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CheckoutRedirectsRequest"]:c0(),["CreateMeCheckoutSessionRequest"]:c1(),["SharedCodec405"]:c2(),["SharedCodec406"]:c3(),["SharedCodec526"]:c4(),["SharedCodec527"]:c5(),["SharedCodec528"]:c6(),["SharedCodec529"]:c7(),["SharedCodec530"]:c8(),["SharedCodec531"]:c9()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateMeCheckoutSessionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
