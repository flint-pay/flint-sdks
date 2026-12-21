import { d9375 as c0, d9376 as c47 } from '../descriptors/data/425.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8554 as c1 } from '../descriptors/data/376.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d10806 as c2, d10810 as c3, d10817 as c11, d10818 as c12 } from '../descriptors/data/509.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d1586 as c4 } from '../descriptors/data/79.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d10912 as c5, d10913 as c7, d10914 as c10, d10915 as c13 } from '../descriptors/data/513.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d10506 as c6 } from '../descriptors/data/491.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8924 as c8 } from '../descriptors/data/400.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8932 as c9 } from '../descriptors/data/401.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d10916 as c14, d10917 as c15, d10918 as c16, d10919 as c42, d10920 as c43, d10921 as c44, d10922 as c45 } from '../descriptors/data/514.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d10827 as c17, d10828 as c18, d10829 as c19, d10830 as c20, d10831 as c21, d10832 as c22, d10833 as c23, d10834 as c24, d10835 as c25, d10836 as c26, d10837 as c27, d10838 as c28, d10839 as c29, d10840 as c30, d10841 as c31, d10842 as c32, d10843 as c33, d10844 as c34, d10845 as c35, d10846 as c36, d10847 as c37, d10848 as c38 } from '../descriptors/data/510.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d10849 as c39, d10850 as c40, d10851 as c41 } from '../descriptors/data/511.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8680 as c46 } from '../descriptors/data/385.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d1586 as d1586 } from '../descriptors/data/79.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1586;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["DeliveryAddressRequest"]:c0(),["MoneyValue"]:c1(),["OrderGiftCardAllocationAcceptance"]:c2(),["OrderPaymentIntentSelection"]:c3(),["PayOrderRequest"]:c4(),["PaymentSourceCredential"]:c5(),["PaymentSourceCredentialStripePaymentMethod"]:c6(),["PaymentSplitRequest"]:c7(),["PlatformFeeMoney"]:c8(),["PlatformFeeRequest"]:c9(),["ReaderPaymentSourceTip"]:c10(),["SharedCodec2195"]:c11(),["SharedCodec2196"]:c12(),["SharedCodec2524"]:c13(),["SharedCodec2525"]:c14(),["SharedCodec2526"]:c15(),["SharedCodec2527"]:c16(),["SharedCodec2545"]:c17(),["SharedCodec2546"]:c18(),["SharedCodec2547"]:c19(),["SharedCodec2548"]:c20(),["SharedCodec2549"]:c21(),["SharedCodec2550"]:c22(),["SharedCodec2551"]:c23(),["SharedCodec2552"]:c24(),["SharedCodec2553"]:c25(),["SharedCodec2554"]:c26(),["SharedCodec2555"]:c27(),["SharedCodec2556"]:c28(),["SharedCodec2557"]:c29(),["SharedCodec2558"]:c30(),["SharedCodec2559"]:c31(),["SharedCodec2560"]:c32(),["SharedCodec2561"]:c33(),["SharedCodec2562"]:c34(),["SharedCodec2563"]:c35(),["SharedCodec2564"]:c36(),["SharedCodec2565"]:c37(),["SharedCodec2566"]:c38(),["SharedCodec2567"]:c39(),["SharedCodec2568"]:c40(),["SharedCodec2569"]:c41(),["SharedCodec379"]:c42(),["SharedCodec381"]:c43(),["SharedCodec382"]:c44(),["SharedCodec383"]:c45(),["SharedCodec47"]:c46(),["SharedCodec861"]:c47()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePayOrderRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
