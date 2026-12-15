import { d9823 as c0, d9824 as c1, d9825 as c5, d9826 as c9, d9820 as c10, d9827 as c11, d9828 as c12, d9829 as c13, d9830 as c14 } from '../descriptors/data/453.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8671 as c2, d8672 as c3, d8673 as c4, d8660 as c6, d8662 as c16, d8663 as c17, d8661 as c18 } from '../descriptors/data/385.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8530 as c7 } from '../descriptors/data/375.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8893 as c8 } from '../descriptors/data/399.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9108 as c15 } from '../descriptors/data/411.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8685 as c19 } from '../descriptors/data/386.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10910 as c20, d10911 as c21, d10912 as c22, d10913 as c23 } from '../descriptors/data/515.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8374 as c24 } from '../descriptors/data/356.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8374 as d8374 } from '../descriptors/data/356.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8374;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["GiftCardCustomAmountBoundsRequest"]:c0(),["GiftCardProductConfigurationRequest"]:c1(),["ImageInputFile"]:c2(),["ImageInputSourceURL"]:c3(),["ImageRequest"]:c4(),["InventoryItemCreateRequest"]:c5(),["MetadataRequest"]:c6(),["MoneyValue"]:c7(),["PlatformFeeMoney"]:c8(),["ProductVariantSelectedOptionRequest"]:c9(),["QuantityPriceBreakRequest"]:c10(),["SharedCodec1524"]:c11(),["SharedCodec1525"]:c12(),["SharedCodec1526"]:c13(),["SharedCodec1527"]:c14(),["SharedCodec158"]:c15(),["SharedCodec3324"]:c16(),["SharedCodec3325"]:c17(),["SharedCodec3326"]:c18(),["SharedCodec3328"]:c19(),["SharedCodec3400"]:c20(),["SharedCodec3401"]:c21(),["SharedCodec3402"]:c22(),["SharedCodec3403"]:c23(),["UpdateProductVariantRequest"]:c24()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateProductVariantRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
