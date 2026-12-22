import { d9358 as c0, d9359 as c46 } from '../descriptors/data/424.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8537 as c1 } from '../descriptors/data/375.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10791 as c2, d10795 as c3, d10802 as c10, d10803 as c11 } from '../descriptors/data/508.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d1583 as c4 } from '../descriptors/data/79.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10894 as c5, d10895 as c7, d10896 as c9, d10897 as c12, d10898 as c13, d10899 as c14 } from '../descriptors/data/512.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10485 as c6 } from '../descriptors/data/490.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8914 as c8 } from '../descriptors/data/400.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10900 as c15, d10901 as c41, d10902 as c42, d10903 as c43, d10904 as c44 } from '../descriptors/data/513.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10812 as c16, d10813 as c17, d10814 as c18, d10815 as c19, d10816 as c20, d10817 as c21, d10818 as c22, d10819 as c23, d10820 as c24, d10821 as c25, d10822 as c26, d10823 as c27, d10824 as c28, d10825 as c29, d10826 as c30, d10827 as c31, d10828 as c32, d10829 as c33, d10830 as c34, d10831 as c35, d10832 as c36, d10833 as c37 } from '../descriptors/data/509.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10834 as c38, d10835 as c39, d10836 as c40 } from '../descriptors/data/510.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8663 as c45 } from '../descriptors/data/384.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d1583 as d1583 } from '../descriptors/data/79.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1583;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["DeliveryAddressRequest"]:c0(),["MoneyValue"]:c1(),["OrderGiftCardAllocationAcceptance"]:c2(),["OrderPaymentIntentSelection"]:c3(),["PayOrderRequest"]:c4(),["PaymentSourceCredential"]:c5(),["PaymentSourceCredentialStripePaymentMethod"]:c6(),["PaymentSplitRequest"]:c7(),["PlatformFeeRequest"]:c8(),["ReaderPaymentSourceTip"]:c9(),["SharedCodec2190"]:c10(),["SharedCodec2191"]:c11(),["SharedCodec2523"]:c12(),["SharedCodec2524"]:c13(),["SharedCodec2525"]:c14(),["SharedCodec2526"]:c15(),["SharedCodec2545"]:c16(),["SharedCodec2546"]:c17(),["SharedCodec2547"]:c18(),["SharedCodec2548"]:c19(),["SharedCodec2549"]:c20(),["SharedCodec2550"]:c21(),["SharedCodec2551"]:c22(),["SharedCodec2552"]:c23(),["SharedCodec2553"]:c24(),["SharedCodec2554"]:c25(),["SharedCodec2555"]:c26(),["SharedCodec2556"]:c27(),["SharedCodec2557"]:c28(),["SharedCodec2558"]:c29(),["SharedCodec2559"]:c30(),["SharedCodec2560"]:c31(),["SharedCodec2561"]:c32(),["SharedCodec2562"]:c33(),["SharedCodec2563"]:c34(),["SharedCodec2564"]:c35(),["SharedCodec2565"]:c36(),["SharedCodec2566"]:c37(),["SharedCodec2567"]:c38(),["SharedCodec2568"]:c39(),["SharedCodec2569"]:c40(),["SharedCodec376"]:c41(),["SharedCodec378"]:c42(),["SharedCodec379"]:c43(),["SharedCodec380"]:c44(),["SharedCodec44"]:c45(),["SharedCodec859"]:c46()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePayOrderRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
