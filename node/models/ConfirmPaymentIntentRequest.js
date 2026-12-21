import { d257 as c0 } from '../descriptors/data/11.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10918 as c1, d10920 as c2, d10921 as c3 } from '../descriptors/data/514.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10922 as c4, d10923 as c5, d10924 as c6, d10925 as c11, d10926 as c13, d10927 as c14, d10928 as c15 } from '../descriptors/data/515.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11062 as c7, d11063 as c8, d11064 as c9, d11065 as c10, d11070 as c12 } from '../descriptors/data/524.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d257 as d257 } from '../descriptors/data/11.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d257;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["ConfirmPaymentIntentRequest"]:c0(),["PaymentSourceCredential"]:c1(),["ReaderPaymentSourceTip"]:c2(),["SharedCodec2525"]:c3(),["SharedCodec2526"]:c4(),["SharedCodec2527"]:c5(),["SharedCodec2528"]:c6(),["SharedCodec375"]:c7(),["SharedCodec376"]:c8(),["SharedCodec377"]:c9(),["SharedCodec378"]:c10(),["SharedCodec379"]:c11(),["SharedCodec380"]:c12(),["SharedCodec381"]:c13(),["SharedCodec382"]:c14(),["SharedCodec383"]:c15()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeConfirmPaymentIntentRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
