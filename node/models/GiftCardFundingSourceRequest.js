import { d925 as c0 } from '../descriptors/data/51.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9725 as c1, d9726 as c2, d9727 as c3, d9728 as c4, d9729 as c5, d9730 as c6, d9731 as c7, d9732 as c8, d9733 as c9, d9734 as c10, d9735 as c11, d9736 as c12, d9737 as c13 } from '../descriptors/data/447.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9738 as c14, d9739 as c15, d9740 as c16, d9741 as c17 } from '../descriptors/data/448.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d925 as d925 } from '../descriptors/data/51.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d925;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["GiftCardFundingSourceRequest"]:c0(),["SharedCodec480"]:c1(),["SharedCodec481"]:c2(),["SharedCodec482"]:c3(),["SharedCodec483"]:c4(),["SharedCodec484"]:c5(),["SharedCodec485"]:c6(),["SharedCodec486"]:c7(),["SharedCodec487"]:c8(),["SharedCodec488"]:c9(),["SharedCodec489"]:c10(),["SharedCodec490"]:c11(),["SharedCodec491"]:c12(),["SharedCodec492"]:c13(),["SharedCodec493"]:c14(),["SharedCodec494"]:c15(),["SharedCodec495"]:c16(),["SharedCodec496"]:c17()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeGiftCardFundingSourceRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
