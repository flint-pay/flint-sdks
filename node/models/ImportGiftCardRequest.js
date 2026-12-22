import { d9750 as c0, d9738 as c22, d9739 as c23, d9740 as c24, d9741 as c25 } from '../descriptors/data/448.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9798 as c1, d9799 as c2 } from '../descriptors/data/450.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8537 as c3 } from '../descriptors/data/375.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9810 as c4, d9811 as c5 } from '../descriptors/data/451.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9722 as c6, d9723 as c7, d9724 as c8, d9725 as c9, d9726 as c10, d9727 as c11, d9728 as c12, d9729 as c13, d9730 as c14, d9731 as c15, d9732 as c16, d9733 as c17, d9734 as c18, d9735 as c19, d9736 as c20, d9737 as c21 } from '../descriptors/data/447.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9799 as d9799 } from '../descriptors/data/450.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9799;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["GiftCardNotificationRecipient"]:c0(),["ImportGiftCardFunding"]:c1(),["ImportGiftCardRequest"]:c2(),["MoneyValue"]:c3(),["SharedCodec1535"]:c4(),["SharedCodec1536"]:c5(),["SharedCodec476"]:c6(),["SharedCodec477"]:c7(),["SharedCodec479"]:c8(),["SharedCodec480"]:c9(),["SharedCodec481"]:c10(),["SharedCodec482"]:c11(),["SharedCodec483"]:c12(),["SharedCodec484"]:c13(),["SharedCodec485"]:c14(),["SharedCodec486"]:c15(),["SharedCodec487"]:c16(),["SharedCodec488"]:c17(),["SharedCodec489"]:c18(),["SharedCodec490"]:c19(),["SharedCodec491"]:c20(),["SharedCodec492"]:c21(),["SharedCodec493"]:c22(),["SharedCodec494"]:c23(),["SharedCodec495"]:c24(),["SharedCodec496"]:c25()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeImportGiftCardRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
