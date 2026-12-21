import { d9381 as c0, d9382 as c32 } from '../descriptors/data/426.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8560 as c1 } from '../descriptors/data/377.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10812 as c2, d10823 as c9, d10824 as c10 } from '../descriptors/data/510.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d1588 as c3 } from '../descriptors/data/79.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10918 as c4, d10919 as c5, d10920 as c8, d10921 as c11 } from '../descriptors/data/514.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8930 as c6 } from '../descriptors/data/401.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8938 as c7 } from '../descriptors/data/402.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10922 as c12, d10923 as c13, d10924 as c14, d10925 as c27, d10926 as c28, d10927 as c29, d10928 as c30 } from '../descriptors/data/515.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10834 as c15, d10835 as c16, d10836 as c17, d10837 as c18, d10838 as c19, d10839 as c20, d10840 as c21, d10841 as c22, d10842 as c23, d10843 as c24, d10844 as c25, d10845 as c26 } from '../descriptors/data/511.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8686 as c31 } from '../descriptors/data/386.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d1588 as d1588 } from '../descriptors/data/79.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1588;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["DeliveryAddressRequest"]:c0(),["MoneyValue"]:c1(),["OrderGiftCardAllocationAcceptance"]:c2(),["PayOrderRequestPay"]:c3(),["PaymentSourceCredential"]:c4(),["PaymentSplitRequest"]:c5(),["PlatformFeeMoney"]:c6(),["PlatformFeeRequest"]:c7(),["ReaderPaymentSourceTip"]:c8(),["SharedCodec2196"]:c9(),["SharedCodec2197"]:c10(),["SharedCodec2525"]:c11(),["SharedCodec2526"]:c12(),["SharedCodec2527"]:c13(),["SharedCodec2528"]:c14(),["SharedCodec2547"]:c15(),["SharedCodec2548"]:c16(),["SharedCodec2549"]:c17(),["SharedCodec2550"]:c18(),["SharedCodec2551"]:c19(),["SharedCodec2552"]:c20(),["SharedCodec2553"]:c21(),["SharedCodec2554"]:c22(),["SharedCodec2555"]:c23(),["SharedCodec2556"]:c24(),["SharedCodec2557"]:c25(),["SharedCodec2558"]:c26(),["SharedCodec379"]:c27(),["SharedCodec381"]:c28(),["SharedCodec382"]:c29(),["SharedCodec383"]:c30(),["SharedCodec47"]:c31(),["SharedCodec861"]:c32()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePayOrderRequestPay(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
