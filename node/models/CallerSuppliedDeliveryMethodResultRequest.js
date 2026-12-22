import { d9429 as c0 } from '../descriptors/data/427.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9430 as c1, d9434 as c2, d9435 as c5, d9436 as c6, d9437 as c7, d9438 as c8, d9439 as c9, d9440 as c10, d9441 as c11, d9442 as c12 } from '../descriptors/data/428.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8537 as c3 } from '../descriptors/data/375.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9452 as c4, d9443 as c13, d9444 as c14 } from '../descriptors/data/429.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9429 as d9429 } from '../descriptors/data/427.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9429;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CallerSuppliedDeliveryMethodResultRequest"]:c0(),["CallerSuppliedDeliveryOutcomeRequest"]:c1(),["DeliveryWindowRequest"]:c2(),["MoneyValue"]:c3(),["SharedCodec226"]:c4(),["SharedCodec227"]:c5(),["SharedCodec228"]:c6(),["SharedCodec229"]:c7(),["SharedCodec230"]:c8(),["SharedCodec231"]:c9(),["SharedCodec232"]:c10(),["SharedCodec233"]:c11(),["SharedCodec234"]:c12(),["SharedCodec235"]:c13(),["SharedCodec236"]:c14()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCallerSuppliedDeliveryMethodResultRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
