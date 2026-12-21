import { d9381 as c0, d9382 as c29 } from '../descriptors/data/426.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8560 as c1 } from '../descriptors/data/377.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10812 as c2, d10816 as c3, d10823 as c7, d10824 as c8 } from '../descriptors/data/510.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d1587 as c4 } from '../descriptors/data/79.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10918 as c5, d10920 as c6, d10921 as c9 } from '../descriptors/data/514.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10922 as c10, d10923 as c11, d10924 as c12, d10925 as c25, d10926 as c26, d10927 as c27, d10928 as c28 } from '../descriptors/data/515.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10834 as c13, d10835 as c14, d10836 as c15, d10837 as c16, d10838 as c17, d10845 as c18, d10847 as c19, d10848 as c20, d10849 as c21, d10850 as c22, d10851 as c23, d10852 as c24 } from '../descriptors/data/511.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d1587 as d1587 } from '../descriptors/data/79.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1587;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["DeliveryAddressRequest"]:c0(),["MoneyValue"]:c1(),["OrderGiftCardAllocationAcceptance"]:c2(),["OrderPaymentIntentSelection"]:c3(),["PayOrderRequestConfirmPaymentIntents"]:c4(),["PaymentSourceCredential"]:c5(),["ReaderPaymentSourceTip"]:c6(),["SharedCodec2196"]:c7(),["SharedCodec2197"]:c8(),["SharedCodec2525"]:c9(),["SharedCodec2526"]:c10(),["SharedCodec2527"]:c11(),["SharedCodec2528"]:c12(),["SharedCodec2547"]:c13(),["SharedCodec2548"]:c14(),["SharedCodec2549"]:c15(),["SharedCodec2550"]:c16(),["SharedCodec2551"]:c17(),["SharedCodec2558"]:c18(),["SharedCodec2560"]:c19(),["SharedCodec2561"]:c20(),["SharedCodec2562"]:c21(),["SharedCodec2563"]:c22(),["SharedCodec2564"]:c23(),["SharedCodec2565"]:c24(),["SharedCodec379"]:c25(),["SharedCodec381"]:c26(),["SharedCodec382"]:c27(),["SharedCodec383"]:c28(),["SharedCodec861"]:c29()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePayOrderRequestConfirmPaymentIntents(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
