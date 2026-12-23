import { d9830 as c0, d9831 as c1, d9832 as c5, d9833 as c8, d9827 as c9, d9834 as c10, d9835 as c11, d9836 as c12, d9837 as c13 } from '../descriptors/data/452.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8682 as c2, d8683 as c3, d8673 as c6, d8675 as c16, d8676 as c17, d8674 as c18 } from '../descriptors/data/385.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8684 as c4, d8698 as c19 } from '../descriptors/data/386.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8537 as c7 } from '../descriptors/data/375.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9122 as c14 } from '../descriptors/data/411.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8906 as c15 } from '../descriptors/data/399.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10926 as c20, d10927 as c21, d10928 as c22, d10929 as c23 } from '../descriptors/data/514.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8387 as c24 } from '../descriptors/data/357.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8387 as d8387 } from '../descriptors/data/357.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8387;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["GiftCardCustomAmountBoundsRequest"]:c0(),["GiftCardProductConfigurationRequest"]:c1(),["ImageInputFile"]:c2(),["ImageInputSourceURL"]:c3(),["ImageRequest"]:c4(),["InventoryItemCreateRequest"]:c5(),["MetadataRequest"]:c6(),["MoneyValue"]:c7(),["ProductVariantSelectedOptionRequest"]:c8(),["QuantityPriceBreakRequest"]:c9(),["SharedCodec1541"]:c10(),["SharedCodec1542"]:c11(),["SharedCodec1543"]:c12(),["SharedCodec1544"]:c13(),["SharedCodec176"]:c14(),["SharedCodec247"]:c15(),["SharedCodec3355"]:c16(),["SharedCodec3356"]:c17(),["SharedCodec3357"]:c18(),["SharedCodec3359"]:c19(),["SharedCodec3431"]:c20(),["SharedCodec3432"]:c21(),["SharedCodec3433"]:c22(),["SharedCodec3434"]:c23(),["UpdateProductVariantRequest"]:c24()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateProductVariantRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
