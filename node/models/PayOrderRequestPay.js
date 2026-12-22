import { d9358 as c0, d9359 as c31 } from '../descriptors/data/424.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8537 as c1 } from '../descriptors/data/375.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10791 as c2, d10802 as c8, d10803 as c9 } from '../descriptors/data/508.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d1585 as c3 } from '../descriptors/data/79.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10894 as c4, d10895 as c5, d10896 as c7, d10897 as c10, d10898 as c11, d10899 as c12 } from '../descriptors/data/512.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8914 as c6 } from '../descriptors/data/400.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10900 as c13, d10901 as c26, d10902 as c27, d10903 as c28, d10904 as c29 } from '../descriptors/data/513.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10813 as c14, d10814 as c15, d10815 as c16, d10816 as c17, d10817 as c18, d10818 as c19, d10819 as c20, d10820 as c21, d10821 as c22, d10822 as c23, d10823 as c24, d10824 as c25 } from '../descriptors/data/509.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8663 as c30 } from '../descriptors/data/384.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d1585 as d1585 } from '../descriptors/data/79.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1585;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["DeliveryAddressRequest"]:c0(),["MoneyValue"]:c1(),["OrderGiftCardAllocationAcceptance"]:c2(),["PayOrderRequestPay"]:c3(),["PaymentSourceCredential"]:c4(),["PaymentSplitRequest"]:c5(),["PlatformFeeRequest"]:c6(),["ReaderPaymentSourceTip"]:c7(),["SharedCodec2190"]:c8(),["SharedCodec2191"]:c9(),["SharedCodec2523"]:c10(),["SharedCodec2524"]:c11(),["SharedCodec2525"]:c12(),["SharedCodec2526"]:c13(),["SharedCodec2546"]:c14(),["SharedCodec2547"]:c15(),["SharedCodec2548"]:c16(),["SharedCodec2549"]:c17(),["SharedCodec2550"]:c18(),["SharedCodec2551"]:c19(),["SharedCodec2552"]:c20(),["SharedCodec2553"]:c21(),["SharedCodec2554"]:c22(),["SharedCodec2555"]:c23(),["SharedCodec2556"]:c24(),["SharedCodec2557"]:c25(),["SharedCodec376"]:c26(),["SharedCodec378"]:c27(),["SharedCodec379"]:c28(),["SharedCodec380"]:c29(),["SharedCodec44"]:c30(),["SharedCodec859"]:c31()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePayOrderRequestPay(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
