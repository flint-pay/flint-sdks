import { d9381 as c0, d9382 as c47 } from '../descriptors/data/426.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8560 as c1 } from '../descriptors/data/377.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10812 as c2, d10816 as c3, d10823 as c11, d10824 as c12 } from '../descriptors/data/510.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d1586 as c4 } from '../descriptors/data/79.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10918 as c5, d10919 as c7, d10920 as c10, d10921 as c13 } from '../descriptors/data/514.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10512 as c6 } from '../descriptors/data/492.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8930 as c8 } from '../descriptors/data/401.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8938 as c9 } from '../descriptors/data/402.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10922 as c14, d10923 as c15, d10924 as c16, d10925 as c42, d10926 as c43, d10927 as c44, d10928 as c45 } from '../descriptors/data/515.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10833 as c17, d10834 as c18, d10835 as c19, d10836 as c20, d10837 as c21, d10838 as c22, d10839 as c23, d10840 as c24, d10841 as c25, d10842 as c26, d10843 as c27, d10844 as c28, d10845 as c29, d10846 as c30, d10847 as c31, d10848 as c32, d10849 as c33, d10850 as c34, d10851 as c35, d10852 as c36, d10853 as c37, d10854 as c38 } from '../descriptors/data/511.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10855 as c39, d10856 as c40, d10857 as c41 } from '../descriptors/data/512.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8686 as c46 } from '../descriptors/data/386.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d1586 as d1586 } from '../descriptors/data/79.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1586;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["DeliveryAddressRequest"]:c0(),["MoneyValue"]:c1(),["OrderGiftCardAllocationAcceptance"]:c2(),["OrderPaymentIntentSelection"]:c3(),["PayOrderRequest"]:c4(),["PaymentSourceCredential"]:c5(),["PaymentSourceCredentialStripePaymentMethod"]:c6(),["PaymentSplitRequest"]:c7(),["PlatformFeeMoney"]:c8(),["PlatformFeeRequest"]:c9(),["ReaderPaymentSourceTip"]:c10(),["SharedCodec2196"]:c11(),["SharedCodec2197"]:c12(),["SharedCodec2525"]:c13(),["SharedCodec2526"]:c14(),["SharedCodec2527"]:c15(),["SharedCodec2528"]:c16(),["SharedCodec2546"]:c17(),["SharedCodec2547"]:c18(),["SharedCodec2548"]:c19(),["SharedCodec2549"]:c20(),["SharedCodec2550"]:c21(),["SharedCodec2551"]:c22(),["SharedCodec2552"]:c23(),["SharedCodec2553"]:c24(),["SharedCodec2554"]:c25(),["SharedCodec2555"]:c26(),["SharedCodec2556"]:c27(),["SharedCodec2557"]:c28(),["SharedCodec2558"]:c29(),["SharedCodec2559"]:c30(),["SharedCodec2560"]:c31(),["SharedCodec2561"]:c32(),["SharedCodec2562"]:c33(),["SharedCodec2563"]:c34(),["SharedCodec2564"]:c35(),["SharedCodec2565"]:c36(),["SharedCodec2566"]:c37(),["SharedCodec2567"]:c38(),["SharedCodec2568"]:c39(),["SharedCodec2569"]:c40(),["SharedCodec2570"]:c41(),["SharedCodec379"]:c42(),["SharedCodec381"]:c43(),["SharedCodec382"]:c44(),["SharedCodec383"]:c45(),["SharedCodec47"]:c46(),["SharedCodec861"]:c47()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePayOrderRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
