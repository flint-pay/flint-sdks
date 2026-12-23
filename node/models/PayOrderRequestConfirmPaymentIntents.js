import { d9358 as c0, d9359 as c29 } from '../descriptors/data/424.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8537 as c1 } from '../descriptors/data/375.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10790 as c2, d10794 as c3, d10801 as c7, d10802 as c8 } from '../descriptors/data/507.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d1584 as c4 } from '../descriptors/data/79.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10893 as c5, d10895 as c6, d10896 as c9, d10897 as c10, d10898 as c11 } from '../descriptors/data/511.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10899 as c12, d10900 as c25, d10901 as c26, d10902 as c27, d10903 as c28 } from '../descriptors/data/512.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10812 as c13, d10813 as c14, d10814 as c15, d10815 as c16, d10816 as c17, d10823 as c18, d10825 as c19, d10826 as c20, d10827 as c21, d10828 as c22, d10829 as c23, d10830 as c24 } from '../descriptors/data/508.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d1584 as d1584 } from '../descriptors/data/79.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1584;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["DeliveryAddressRequest"]:c0(),["MoneyValue"]:c1(),["OrderGiftCardAllocationAcceptance"]:c2(),["OrderPaymentIntentSelection"]:c3(),["PayOrderRequestConfirmPaymentIntents"]:c4(),["PaymentSourceCredential"]:c5(),["ReaderPaymentSourceTip"]:c6(),["SharedCodec2192"]:c7(),["SharedCodec2193"]:c8(),["SharedCodec2522"]:c9(),["SharedCodec2523"]:c10(),["SharedCodec2524"]:c11(),["SharedCodec2525"]:c12(),["SharedCodec2545"]:c13(),["SharedCodec2546"]:c14(),["SharedCodec2547"]:c15(),["SharedCodec2548"]:c16(),["SharedCodec2549"]:c17(),["SharedCodec2556"]:c18(),["SharedCodec2558"]:c19(),["SharedCodec2559"]:c20(),["SharedCodec2560"]:c21(),["SharedCodec2561"]:c22(),["SharedCodec2562"]:c23(),["SharedCodec2563"]:c24(),["SharedCodec378"]:c25(),["SharedCodec380"]:c26(),["SharedCodec381"]:c27(),["SharedCodec382"]:c28(),["SharedCodec861"]:c29()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePayOrderRequestConfirmPaymentIntents(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
