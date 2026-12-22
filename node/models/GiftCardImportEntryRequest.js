import { d9792 as c0, d9796 as c2, d9798 as c3, d9799 as c4 } from '../descriptors/data/450.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9750 as c1, d9738 as c24, d9739 as c25, d9740 as c26, d9741 as c27 } from '../descriptors/data/448.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8537 as c5 } from '../descriptors/data/375.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9810 as c6, d9811 as c7 } from '../descriptors/data/451.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9722 as c8, d9723 as c9, d9724 as c10, d9725 as c11, d9726 as c12, d9727 as c13, d9728 as c14, d9729 as c15, d9730 as c16, d9731 as c17, d9732 as c18, d9733 as c19, d9734 as c20, d9735 as c21, d9736 as c22, d9737 as c23 } from '../descriptors/data/447.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9792 as d9792 } from '../descriptors/data/450.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9792;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["GiftCardImportEntryRequest"]:c0(),["GiftCardNotificationRecipient"]:c1(),["ImportEntryRejection"]:c2(),["ImportGiftCardFunding"]:c3(),["ImportGiftCardRequest"]:c4(),["MoneyValue"]:c5(),["SharedCodec1535"]:c6(),["SharedCodec1536"]:c7(),["SharedCodec476"]:c8(),["SharedCodec477"]:c9(),["SharedCodec479"]:c10(),["SharedCodec480"]:c11(),["SharedCodec481"]:c12(),["SharedCodec482"]:c13(),["SharedCodec483"]:c14(),["SharedCodec484"]:c15(),["SharedCodec485"]:c16(),["SharedCodec486"]:c17(),["SharedCodec487"]:c18(),["SharedCodec488"]:c19(),["SharedCodec489"]:c20(),["SharedCodec490"]:c21(),["SharedCodec491"]:c22(),["SharedCodec492"]:c23(),["SharedCodec493"]:c24(),["SharedCodec494"]:c25(),["SharedCodec495"]:c26(),["SharedCodec496"]:c27()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeGiftCardImportEntryRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
