import { d322 as c0 } from '../descriptors/data/16.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9792 as c1, d9796 as c3, d9798 as c4, d9799 as c5 } from '../descriptors/data/450.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9750 as c2, d9738 as c25, d9739 as c26, d9740 as c27, d9741 as c28 } from '../descriptors/data/448.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8537 as c6 } from '../descriptors/data/375.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9810 as c7, d9811 as c8 } from '../descriptors/data/451.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9722 as c9, d9723 as c10, d9724 as c11, d9725 as c12, d9726 as c13, d9727 as c14, d9728 as c15, d9729 as c16, d9730 as c17, d9731 as c18, d9732 as c19, d9733 as c20, d9734 as c21, d9735 as c22, d9736 as c23, d9737 as c24 } from '../descriptors/data/447.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d322 as d322 } from '../descriptors/data/16.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d322;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateGiftCardImportEntriesRequest"]:c0(),["GiftCardImportEntryRequest"]:c1(),["GiftCardNotificationRecipient"]:c2(),["ImportEntryRejection"]:c3(),["ImportGiftCardFunding"]:c4(),["ImportGiftCardRequest"]:c5(),["MoneyValue"]:c6(),["SharedCodec1535"]:c7(),["SharedCodec1536"]:c8(),["SharedCodec476"]:c9(),["SharedCodec477"]:c10(),["SharedCodec479"]:c11(),["SharedCodec480"]:c12(),["SharedCodec481"]:c13(),["SharedCodec482"]:c14(),["SharedCodec483"]:c15(),["SharedCodec484"]:c16(),["SharedCodec485"]:c17(),["SharedCodec486"]:c18(),["SharedCodec487"]:c19(),["SharedCodec488"]:c20(),["SharedCodec489"]:c21(),["SharedCodec490"]:c22(),["SharedCodec491"]:c23(),["SharedCodec492"]:c24(),["SharedCodec493"]:c25(),["SharedCodec494"]:c26(),["SharedCodec495"]:c27(),["SharedCodec496"]:c28()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateGiftCardImportEntriesRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
