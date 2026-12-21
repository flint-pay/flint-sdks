import { d9381 as c0, d9382 as c12 } from '../descriptors/data/426.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8560 as c1 } from '../descriptors/data/377.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d1590 as c2 } from '../descriptors/data/79.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10512 as c3 } from '../descriptors/data/492.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10834 as c4, d10835 as c5, d10836 as c6, d10837 as c7, d10838 as c8, d10854 as c9 } from '../descriptors/data/511.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10855 as c10, d10856 as c11 } from '../descriptors/data/512.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d1590 as d1590 } from '../descriptors/data/79.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1590;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["DeliveryAddressRequest"]:c0(),["MoneyValue"]:c1(),["PayOrderRequestSetup"]:c2(),["PaymentSourceCredentialStripePaymentMethod"]:c3(),["SharedCodec2547"]:c4(),["SharedCodec2548"]:c5(),["SharedCodec2549"]:c6(),["SharedCodec2550"]:c7(),["SharedCodec2551"]:c8(),["SharedCodec2567"]:c9(),["SharedCodec2568"]:c10(),["SharedCodec2569"]:c11(),["SharedCodec861"]:c12()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePayOrderRequestSetup(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
