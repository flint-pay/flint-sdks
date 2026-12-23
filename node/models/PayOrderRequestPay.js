import { d9358 as c0, d9359 as c31 } from '../descriptors/data/424.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8537 as c1 } from '../descriptors/data/375.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10790 as c2, d10801 as c8, d10802 as c9 } from '../descriptors/data/507.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d1585 as c3 } from '../descriptors/data/79.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10893 as c4, d10894 as c5, d10895 as c7, d10896 as c10, d10897 as c11, d10898 as c12 } from '../descriptors/data/511.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8914 as c6 } from '../descriptors/data/400.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10899 as c13, d10900 as c26, d10901 as c27, d10902 as c28, d10903 as c29 } from '../descriptors/data/512.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10812 as c14, d10813 as c15, d10814 as c16, d10815 as c17, d10816 as c18, d10817 as c19, d10818 as c20, d10819 as c21, d10820 as c22, d10821 as c23, d10822 as c24, d10823 as c25 } from '../descriptors/data/508.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8663 as c30 } from '../descriptors/data/384.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d1585 as d1585 } from '../descriptors/data/79.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1585;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["DeliveryAddressRequest"]:c0(),["MoneyValue"]:c1(),["OrderGiftCardAllocationAcceptance"]:c2(),["PayOrderRequestPay"]:c3(),["PaymentSourceCredential"]:c4(),["PaymentSplitRequest"]:c5(),["PlatformFeeRequest"]:c6(),["ReaderPaymentSourceTip"]:c7(),["SharedCodec2192"]:c8(),["SharedCodec2193"]:c9(),["SharedCodec2522"]:c10(),["SharedCodec2523"]:c11(),["SharedCodec2524"]:c12(),["SharedCodec2525"]:c13(),["SharedCodec2545"]:c14(),["SharedCodec2546"]:c15(),["SharedCodec2547"]:c16(),["SharedCodec2548"]:c17(),["SharedCodec2549"]:c18(),["SharedCodec2550"]:c19(),["SharedCodec2551"]:c20(),["SharedCodec2552"]:c21(),["SharedCodec2553"]:c22(),["SharedCodec2554"]:c23(),["SharedCodec2555"]:c24(),["SharedCodec2556"]:c25(),["SharedCodec378"]:c26(),["SharedCodec380"]:c27(),["SharedCodec381"]:c28(),["SharedCodec382"]:c29(),["SharedCodec44"]:c30(),["SharedCodec861"]:c31()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePayOrderRequestPay(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
