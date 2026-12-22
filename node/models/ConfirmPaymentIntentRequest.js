import { d255 as c0 } from '../descriptors/data/11.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10894 as c1, d10896 as c2, d10897 as c3, d10898 as c4, d10899 as c5 } from '../descriptors/data/512.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10900 as c6, d10901 as c11, d10902 as c13, d10903 as c14, d10904 as c15 } from '../descriptors/data/513.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11036 as c7, d11037 as c8, d11038 as c9, d11039 as c10, d11040 as c12 } from '../descriptors/data/521.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d255 as d255 } from '../descriptors/data/11.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d255;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["ConfirmPaymentIntentRequest"]:c0(),["PaymentSourceCredential"]:c1(),["ReaderPaymentSourceTip"]:c2(),["SharedCodec2523"]:c3(),["SharedCodec2524"]:c4(),["SharedCodec2525"]:c5(),["SharedCodec2526"]:c6(),["SharedCodec372"]:c7(),["SharedCodec373"]:c8(),["SharedCodec374"]:c9(),["SharedCodec375"]:c10(),["SharedCodec376"]:c11(),["SharedCodec377"]:c12(),["SharedCodec378"]:c13(),["SharedCodec379"]:c14(),["SharedCodec380"]:c15()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeConfirmPaymentIntentRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
