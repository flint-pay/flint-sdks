import { d255 as c0 } from '../descriptors/data/11.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10893 as c1, d10895 as c2, d10896 as c3, d10897 as c4, d10898 as c5 } from '../descriptors/data/511.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10899 as c6, d10900 as c11, d10901 as c13, d10902 as c14, d10903 as c15 } from '../descriptors/data/512.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11035 as c7, d11036 as c8, d11037 as c9, d11038 as c10, d11040 as c12 } from '../descriptors/data/520.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d255 as d255 } from '../descriptors/data/11.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d255;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["ConfirmPaymentIntentRequest"]:c0(),["PaymentSourceCredential"]:c1(),["ReaderPaymentSourceTip"]:c2(),["SharedCodec2522"]:c3(),["SharedCodec2523"]:c4(),["SharedCodec2524"]:c5(),["SharedCodec2525"]:c6(),["SharedCodec374"]:c7(),["SharedCodec375"]:c8(),["SharedCodec376"]:c9(),["SharedCodec377"]:c10(),["SharedCodec378"]:c11(),["SharedCodec379"]:c12(),["SharedCodec380"]:c13(),["SharedCodec381"]:c14(),["SharedCodec382"]:c15()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeConfirmPaymentIntentRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
