import { d322 as c0 } from '../descriptors/data/16.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9790 as c1 } from '../descriptors/data/449.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9748 as c2, d9732 as c21, d9733 as c22, d9734 as c23, d9735 as c24, d9736 as c25, d9737 as c26, d9738 as c27, d9739 as c28 } from '../descriptors/data/447.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9794 as c3, d9796 as c4, d9797 as c5 } from '../descriptors/data/450.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8537 as c6 } from '../descriptors/data/375.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9808 as c7, d9809 as c8 } from '../descriptors/data/451.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9720 as c9, d9721 as c10, d9722 as c11, d9723 as c12, d9724 as c13, d9725 as c14, d9726 as c15, d9727 as c16, d9728 as c17, d9729 as c18, d9730 as c19, d9731 as c20 } from '../descriptors/data/446.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d322 as d322 } from '../descriptors/data/16.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d322;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateGiftCardImportEntriesRequest"]:c0(),["GiftCardImportEntryRequest"]:c1(),["GiftCardNotificationRecipient"]:c2(),["ImportEntryRejection"]:c3(),["ImportGiftCardFunding"]:c4(),["ImportGiftCardRequest"]:c5(),["MoneyValue"]:c6(),["SharedCodec1537"]:c7(),["SharedCodec1538"]:c8(),["SharedCodec478"]:c9(),["SharedCodec479"]:c10(),["SharedCodec481"]:c11(),["SharedCodec482"]:c12(),["SharedCodec483"]:c13(),["SharedCodec484"]:c14(),["SharedCodec485"]:c15(),["SharedCodec486"]:c16(),["SharedCodec487"]:c17(),["SharedCodec488"]:c18(),["SharedCodec489"]:c19(),["SharedCodec490"]:c20(),["SharedCodec491"]:c21(),["SharedCodec492"]:c22(),["SharedCodec493"]:c23(),["SharedCodec494"]:c24(),["SharedCodec495"]:c25(),["SharedCodec496"]:c26(),["SharedCodec497"]:c27(),["SharedCodec498"]:c28()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateGiftCardImportEntriesRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
