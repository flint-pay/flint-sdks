import { d9748 as c0, d9732 as c18, d9733 as c19, d9734 as c20, d9735 as c21, d9736 as c22, d9737 as c23, d9738 as c24, d9739 as c25 } from '../descriptors/data/447.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9796 as c1, d9797 as c2 } from '../descriptors/data/450.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8537 as c3 } from '../descriptors/data/375.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9808 as c4, d9809 as c5 } from '../descriptors/data/451.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9720 as c6, d9721 as c7, d9722 as c8, d9723 as c9, d9724 as c10, d9725 as c11, d9726 as c12, d9727 as c13, d9728 as c14, d9729 as c15, d9730 as c16, d9731 as c17 } from '../descriptors/data/446.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9797 as d9797 } from '../descriptors/data/450.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9797;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["GiftCardNotificationRecipient"]:c0(),["ImportGiftCardFunding"]:c1(),["ImportGiftCardRequest"]:c2(),["MoneyValue"]:c3(),["SharedCodec1537"]:c4(),["SharedCodec1538"]:c5(),["SharedCodec478"]:c6(),["SharedCodec479"]:c7(),["SharedCodec481"]:c8(),["SharedCodec482"]:c9(),["SharedCodec483"]:c10(),["SharedCodec484"]:c11(),["SharedCodec485"]:c12(),["SharedCodec486"]:c13(),["SharedCodec487"]:c14(),["SharedCodec488"]:c15(),["SharedCodec489"]:c16(),["SharedCodec490"]:c17(),["SharedCodec491"]:c18(),["SharedCodec492"]:c19(),["SharedCodec493"]:c20(),["SharedCodec494"]:c21(),["SharedCodec495"]:c22(),["SharedCodec496"]:c23(),["SharedCodec497"]:c24(),["SharedCodec498"]:c25()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeImportGiftCardRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
