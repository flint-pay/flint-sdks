import { d9358 as c0, d9359 as c29 } from '../descriptors/data/424.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8537 as c1 } from '../descriptors/data/375.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10791 as c2, d10795 as c3, d10802 as c7, d10803 as c8 } from '../descriptors/data/508.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d1584 as c4 } from '../descriptors/data/79.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10894 as c5, d10896 as c6, d10897 as c9, d10898 as c10, d10899 as c11 } from '../descriptors/data/512.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10900 as c12, d10901 as c25, d10902 as c26, d10903 as c27, d10904 as c28 } from '../descriptors/data/513.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10813 as c13, d10814 as c14, d10815 as c15, d10816 as c16, d10817 as c17, d10824 as c18, d10826 as c19, d10827 as c20, d10828 as c21, d10829 as c22, d10830 as c23, d10831 as c24 } from '../descriptors/data/509.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d1584 as d1584 } from '../descriptors/data/79.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1584;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["DeliveryAddressRequest"]:c0(),["MoneyValue"]:c1(),["OrderGiftCardAllocationAcceptance"]:c2(),["OrderPaymentIntentSelection"]:c3(),["PayOrderRequestConfirmPaymentIntents"]:c4(),["PaymentSourceCredential"]:c5(),["ReaderPaymentSourceTip"]:c6(),["SharedCodec2190"]:c7(),["SharedCodec2191"]:c8(),["SharedCodec2523"]:c9(),["SharedCodec2524"]:c10(),["SharedCodec2525"]:c11(),["SharedCodec2526"]:c12(),["SharedCodec2546"]:c13(),["SharedCodec2547"]:c14(),["SharedCodec2548"]:c15(),["SharedCodec2549"]:c16(),["SharedCodec2550"]:c17(),["SharedCodec2557"]:c18(),["SharedCodec2559"]:c19(),["SharedCodec2560"]:c20(),["SharedCodec2561"]:c21(),["SharedCodec2562"]:c22(),["SharedCodec2563"]:c23(),["SharedCodec2564"]:c24(),["SharedCodec376"]:c25(),["SharedCodec378"]:c26(),["SharedCodec379"]:c27(),["SharedCodec380"]:c28(),["SharedCodec859"]:c29()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePayOrderRequestConfirmPaymentIntents(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
