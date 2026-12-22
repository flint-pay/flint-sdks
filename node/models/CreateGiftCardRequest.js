import { d329 as c0 } from '../descriptors/data/17.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9750 as c1, d9738 as c21, d9739 as c22, d9740 as c23, d9741 as c24 } from '../descriptors/data/448.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8537 as c2 } from '../descriptors/data/375.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8663 as c3 } from '../descriptors/data/384.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9722 as c4, d9723 as c5, d9718 as c6, d9724 as c7, d9725 as c8, d9726 as c9, d9727 as c10, d9728 as c11, d9729 as c12, d9730 as c13, d9731 as c14, d9732 as c15, d9733 as c16, d9734 as c17, d9735 as c18, d9736 as c19, d9737 as c20, d9719 as c25, d9720 as c26, d9721 as c27 } from '../descriptors/data/447.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9786 as c28, d9787 as c29 } from '../descriptors/data/450.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d329 as d329 } from '../descriptors/data/17.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d329;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateGiftCardRequest"]:c0(),["GiftCardNotificationRecipient"]:c1(),["MoneyValue"]:c2(),["SharedCodec44"]:c3(),["SharedCodec476"]:c4(),["SharedCodec477"]:c5(),["SharedCodec478"]:c6(),["SharedCodec479"]:c7(),["SharedCodec480"]:c8(),["SharedCodec481"]:c9(),["SharedCodec482"]:c10(),["SharedCodec483"]:c11(),["SharedCodec484"]:c12(),["SharedCodec485"]:c13(),["SharedCodec486"]:c14(),["SharedCodec487"]:c15(),["SharedCodec488"]:c16(),["SharedCodec489"]:c17(),["SharedCodec490"]:c18(),["SharedCodec491"]:c19(),["SharedCodec492"]:c20(),["SharedCodec493"]:c21(),["SharedCodec494"]:c22(),["SharedCodec495"]:c23(),["SharedCodec496"]:c24(),["SharedCodec497"]:c25(),["SharedCodec498"]:c26(),["SharedCodec499"]:c27(),["SharedCodec503"]:c28(),["SharedCodec504"]:c29()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateGiftCardRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
