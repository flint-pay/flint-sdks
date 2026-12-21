import { d9375 as c0, d9376 as c29 } from '../descriptors/data/425.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8554 as c1 } from '../descriptors/data/376.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d10806 as c2, d10810 as c3, d10817 as c7, d10818 as c8 } from '../descriptors/data/509.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d1587 as c4 } from '../descriptors/data/79.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d10912 as c5, d10914 as c6, d10915 as c9 } from '../descriptors/data/513.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d10916 as c10, d10917 as c11, d10918 as c12, d10919 as c25, d10920 as c26, d10921 as c27, d10922 as c28 } from '../descriptors/data/514.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d10828 as c13, d10829 as c14, d10830 as c15, d10831 as c16, d10832 as c17, d10839 as c18, d10841 as c19, d10842 as c20, d10843 as c21, d10844 as c22, d10845 as c23, d10846 as c24 } from '../descriptors/data/510.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d1587 as d1587 } from '../descriptors/data/79.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1587;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["DeliveryAddressRequest"]:c0(),["MoneyValue"]:c1(),["OrderGiftCardAllocationAcceptance"]:c2(),["OrderPaymentIntentSelection"]:c3(),["PayOrderRequestConfirmPaymentIntents"]:c4(),["PaymentSourceCredential"]:c5(),["ReaderPaymentSourceTip"]:c6(),["SharedCodec2195"]:c7(),["SharedCodec2196"]:c8(),["SharedCodec2524"]:c9(),["SharedCodec2525"]:c10(),["SharedCodec2526"]:c11(),["SharedCodec2527"]:c12(),["SharedCodec2546"]:c13(),["SharedCodec2547"]:c14(),["SharedCodec2548"]:c15(),["SharedCodec2549"]:c16(),["SharedCodec2550"]:c17(),["SharedCodec2557"]:c18(),["SharedCodec2559"]:c19(),["SharedCodec2560"]:c20(),["SharedCodec2561"]:c21(),["SharedCodec2562"]:c22(),["SharedCodec2563"]:c23(),["SharedCodec2564"]:c24(),["SharedCodec379"]:c25(),["SharedCodec381"]:c26(),["SharedCodec382"]:c27(),["SharedCodec383"]:c28(),["SharedCodec861"]:c29()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePayOrderRequestConfirmPaymentIntents(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
