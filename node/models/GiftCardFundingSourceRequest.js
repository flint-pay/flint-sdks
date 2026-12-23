import { d925 as c0 } from '../descriptors/data/51.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9723 as c1, d9724 as c2, d9725 as c3, d9726 as c4, d9727 as c5, d9728 as c6, d9729 as c7, d9730 as c8, d9731 as c9 } from '../descriptors/data/446.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9732 as c10, d9733 as c11, d9734 as c12, d9735 as c13, d9736 as c14, d9737 as c15, d9738 as c16, d9739 as c17 } from '../descriptors/data/447.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d925 as d925 } from '../descriptors/data/51.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d925;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["GiftCardFundingSourceRequest"]:c0(),["SharedCodec482"]:c1(),["SharedCodec483"]:c2(),["SharedCodec484"]:c3(),["SharedCodec485"]:c4(),["SharedCodec486"]:c5(),["SharedCodec487"]:c6(),["SharedCodec488"]:c7(),["SharedCodec489"]:c8(),["SharedCodec490"]:c9(),["SharedCodec491"]:c10(),["SharedCodec492"]:c11(),["SharedCodec493"]:c12(),["SharedCodec494"]:c13(),["SharedCodec495"]:c14(),["SharedCodec496"]:c15(),["SharedCodec497"]:c16(),["SharedCodec498"]:c17()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeGiftCardFundingSourceRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
