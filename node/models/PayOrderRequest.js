import { d9358 as c0, d9359 as c46 } from '../descriptors/data/424.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8537 as c1 } from '../descriptors/data/375.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10790 as c2, d10794 as c3, d10801 as c10, d10802 as c11 } from '../descriptors/data/507.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d1583 as c4 } from '../descriptors/data/79.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10893 as c5, d10894 as c7, d10895 as c9, d10896 as c12, d10897 as c13, d10898 as c14 } from '../descriptors/data/511.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10484 as c6 } from '../descriptors/data/489.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8914 as c8 } from '../descriptors/data/400.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10899 as c15, d10900 as c41, d10901 as c42, d10902 as c43, d10903 as c44 } from '../descriptors/data/512.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10811 as c16, d10812 as c17, d10813 as c18, d10814 as c19, d10815 as c20, d10816 as c21, d10817 as c22, d10818 as c23, d10819 as c24, d10820 as c25, d10821 as c26, d10822 as c27, d10823 as c28, d10824 as c29, d10825 as c30, d10826 as c31, d10827 as c32, d10828 as c33, d10829 as c34, d10830 as c35, d10831 as c36, d10832 as c37 } from '../descriptors/data/508.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10833 as c38, d10834 as c39, d10835 as c40 } from '../descriptors/data/509.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8663 as c45 } from '../descriptors/data/384.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d1583 as d1583 } from '../descriptors/data/79.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1583;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["DeliveryAddressRequest"]:c0(),["MoneyValue"]:c1(),["OrderGiftCardAllocationAcceptance"]:c2(),["OrderPaymentIntentSelection"]:c3(),["PayOrderRequest"]:c4(),["PaymentSourceCredential"]:c5(),["PaymentSourceCredentialStripePaymentMethod"]:c6(),["PaymentSplitRequest"]:c7(),["PlatformFeeRequest"]:c8(),["ReaderPaymentSourceTip"]:c9(),["SharedCodec2192"]:c10(),["SharedCodec2193"]:c11(),["SharedCodec2522"]:c12(),["SharedCodec2523"]:c13(),["SharedCodec2524"]:c14(),["SharedCodec2525"]:c15(),["SharedCodec2544"]:c16(),["SharedCodec2545"]:c17(),["SharedCodec2546"]:c18(),["SharedCodec2547"]:c19(),["SharedCodec2548"]:c20(),["SharedCodec2549"]:c21(),["SharedCodec2550"]:c22(),["SharedCodec2551"]:c23(),["SharedCodec2552"]:c24(),["SharedCodec2553"]:c25(),["SharedCodec2554"]:c26(),["SharedCodec2555"]:c27(),["SharedCodec2556"]:c28(),["SharedCodec2557"]:c29(),["SharedCodec2558"]:c30(),["SharedCodec2559"]:c31(),["SharedCodec2560"]:c32(),["SharedCodec2561"]:c33(),["SharedCodec2562"]:c34(),["SharedCodec2563"]:c35(),["SharedCodec2564"]:c36(),["SharedCodec2565"]:c37(),["SharedCodec2566"]:c38(),["SharedCodec2567"]:c39(),["SharedCodec2568"]:c40(),["SharedCodec378"]:c41(),["SharedCodec380"]:c42(),["SharedCodec381"]:c43(),["SharedCodec382"]:c44(),["SharedCodec44"]:c45(),["SharedCodec861"]:c46()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePayOrderRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
