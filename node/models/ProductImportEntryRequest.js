import { d9828 as c0, d9829 as c1, d9830 as c3, d9831 as c4, d9832 as c12, d9833 as c16, d9827 as c17, d9834 as c20, d9835 as c21, d9836 as c22, d9837 as c23, d9838 as c27, d9839 as c28, d9840 as c29 } from '../descriptors/data/452.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9361 as c2, d9362 as c30 } from '../descriptors/data/424.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8682 as c5, d8683 as c6, d8673 as c13 } from '../descriptors/data/385.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8684 as c7 } from '../descriptors/data/386.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9794 as c8, d9798 as c9, d9799 as c10, d9800 as c11, d9801 as c15 } from '../descriptors/data/450.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8537 as c14 } from '../descriptors/data/375.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9810 as c18, d9811 as c19, d9812 as c24 } from '../descriptors/data/451.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9122 as c25 } from '../descriptors/data/411.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8906 as c26 } from '../descriptors/data/399.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9801 as d9801 } from '../descriptors/data/450.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9801;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateProductOptionRequest"]:c0(),["CreateProductOptionValueRequest"]:c1(),["DimensionsRequest"]:c2(),["GiftCardCustomAmountBoundsRequest"]:c3(),["GiftCardProductConfigurationRequest"]:c4(),["ImageInputFile"]:c5(),["ImageInputSourceURL"]:c6(),["ImageRequest"]:c7(),["ImportEntryRejection"]:c8(),["ImportOpeningStockRequest"]:c9(),["ImportProductRequest"]:c10(),["ImportProductVariantRequest"]:c11(),["InventoryItemCreateRequest"]:c12(),["MetadataRequest"]:c13(),["MoneyValue"]:c14(),["ProductImportEntryRequest"]:c15(),["ProductVariantSelectedOptionRequest"]:c16(),["QuantityPriceBreakRequest"]:c17(),["SharedCodec1539"]:c18(),["SharedCodec1540"]:c19(),["SharedCodec1541"]:c20(),["SharedCodec1542"]:c21(),["SharedCodec1543"]:c22(),["SharedCodec1544"]:c23(),["SharedCodec1545"]:c24(),["SharedCodec176"]:c25(),["SharedCodec247"]:c26(),["SharedCodec605"]:c27(),["SharedCodec606"]:c28(),["SharedCodec608"]:c29(),["WeightRequest"]:c30()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeProductImportEntryRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
