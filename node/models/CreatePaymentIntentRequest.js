import { d395 as c0 } from '../descriptors/data/22.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8673 as c1 } from '../descriptors/data/385.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8537 as c2 } from '../descriptors/data/375.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11010 as c3, d11011 as c4 } from '../descriptors/data/519.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10895 as c5 } from '../descriptors/data/512.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8914 as c6 } from '../descriptors/data/400.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8906 as c7 } from '../descriptors/data/399.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8663 as c8 } from '../descriptors/data/384.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11054 as c9, d11055 as c10, d11056 as c11, d11057 as c12, d11058 as c13, d11059 as c14, d11060 as c15, d11061 as c16, d11062 as c17, d11063 as c18, d11064 as c19, d11065 as c20, d11066 as c21, d11067 as c22, d11068 as c23, d11069 as c24 } from '../descriptors/data/522.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d395 as d395 } from '../descriptors/data/22.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d395;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreatePaymentIntentRequest"]:c0(),["MetadataRequest"]:c1(),["MoneyValue"]:c2(),["OrderPaymentSourceCardSelection"]:c3(),["OrderPaymentSourceSelection"]:c4(),["PaymentSplitRequest"]:c5(),["PlatformFeeRequest"]:c6(),["SharedCodec246"]:c7(),["SharedCodec44"]:c8(),["SharedCodec582"]:c9(),["SharedCodec583"]:c10(),["SharedCodec584"]:c11(),["SharedCodec585"]:c12(),["SharedCodec586"]:c13(),["SharedCodec587"]:c14(),["SharedCodec588"]:c15(),["SharedCodec589"]:c16(),["SharedCodec590"]:c17(),["SharedCodec591"]:c18(),["SharedCodec592"]:c19(),["SharedCodec593"]:c20(),["SharedCodec594"]:c21(),["SharedCodec595"]:c22(),["SharedCodec596"]:c23(),["SharedCodec597"]:c24()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreatePaymentIntentRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
