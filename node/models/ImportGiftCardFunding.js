import { d9798 as c0 } from '../descriptors/data/450.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8537 as c1 } from '../descriptors/data/375.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9810 as c2, d9811 as c3 } from '../descriptors/data/451.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9722 as c4, d9723 as c5, d9724 as c6, d9725 as c7, d9726 as c8, d9727 as c9, d9728 as c10, d9729 as c11, d9730 as c12, d9731 as c13, d9732 as c14, d9733 as c15, d9734 as c16, d9735 as c17, d9736 as c18, d9737 as c19 } from '../descriptors/data/447.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9738 as c20, d9739 as c21, d9740 as c22, d9741 as c23 } from '../descriptors/data/448.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9798 as d9798 } from '../descriptors/data/450.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9798;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["ImportGiftCardFunding"]:c0(),["MoneyValue"]:c1(),["SharedCodec1535"]:c2(),["SharedCodec1536"]:c3(),["SharedCodec476"]:c4(),["SharedCodec477"]:c5(),["SharedCodec479"]:c6(),["SharedCodec480"]:c7(),["SharedCodec481"]:c8(),["SharedCodec482"]:c9(),["SharedCodec483"]:c10(),["SharedCodec484"]:c11(),["SharedCodec485"]:c12(),["SharedCodec486"]:c13(),["SharedCodec487"]:c14(),["SharedCodec488"]:c15(),["SharedCodec489"]:c16(),["SharedCodec490"]:c17(),["SharedCodec491"]:c18(),["SharedCodec492"]:c19(),["SharedCodec493"]:c20(),["SharedCodec494"]:c21(),["SharedCodec495"]:c22(),["SharedCodec496"]:c23()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeImportGiftCardFunding(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
