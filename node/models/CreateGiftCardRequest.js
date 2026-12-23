import { d329 as c0 } from '../descriptors/data/17.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9748 as c1, d9732 as c17, d9733 as c18, d9734 as c19, d9735 as c20, d9736 as c21, d9737 as c22, d9738 as c23, d9739 as c24 } from '../descriptors/data/447.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8537 as c2 } from '../descriptors/data/375.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8663 as c3 } from '../descriptors/data/384.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9720 as c4, d9721 as c5, d9716 as c6, d9722 as c7, d9723 as c8, d9724 as c9, d9725 as c10, d9726 as c11, d9727 as c12, d9728 as c13, d9729 as c14, d9730 as c15, d9731 as c16, d9717 as c25, d9718 as c26, d9719 as c27 } from '../descriptors/data/446.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9784 as c28, d9785 as c29 } from '../descriptors/data/449.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d329 as d329 } from '../descriptors/data/17.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d329;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateGiftCardRequest"]:c0(),["GiftCardNotificationRecipient"]:c1(),["MoneyValue"]:c2(),["SharedCodec44"]:c3(),["SharedCodec478"]:c4(),["SharedCodec479"]:c5(),["SharedCodec480"]:c6(),["SharedCodec481"]:c7(),["SharedCodec482"]:c8(),["SharedCodec483"]:c9(),["SharedCodec484"]:c10(),["SharedCodec485"]:c11(),["SharedCodec486"]:c12(),["SharedCodec487"]:c13(),["SharedCodec488"]:c14(),["SharedCodec489"]:c15(),["SharedCodec490"]:c16(),["SharedCodec491"]:c17(),["SharedCodec492"]:c18(),["SharedCodec493"]:c19(),["SharedCodec494"]:c20(),["SharedCodec495"]:c21(),["SharedCodec496"]:c22(),["SharedCodec497"]:c23(),["SharedCodec498"]:c24(),["SharedCodec499"]:c25(),["SharedCodec500"]:c26(),["SharedCodec501"]:c27(),["SharedCodec505"]:c28(),["SharedCodec506"]:c29()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateGiftCardRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
