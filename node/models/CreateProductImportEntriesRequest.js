import { d403 as c0 } from '../descriptors/data/23.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9828 as c1, d9829 as c2, d9830 as c4, d9831 as c5, d9832 as c13, d9833 as c17, d9827 as c18, d9834 as c21, d9835 as c22, d9836 as c23, d9837 as c24, d9838 as c28, d9839 as c29, d9840 as c30 } from '../descriptors/data/452.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9361 as c3, d9362 as c31 } from '../descriptors/data/424.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8682 as c6, d8683 as c7, d8673 as c14 } from '../descriptors/data/385.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8684 as c8 } from '../descriptors/data/386.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9794 as c9, d9798 as c10, d9799 as c11, d9800 as c12, d9801 as c16 } from '../descriptors/data/450.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8537 as c15 } from '../descriptors/data/375.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9810 as c19, d9811 as c20, d9812 as c25 } from '../descriptors/data/451.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9122 as c26 } from '../descriptors/data/411.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8906 as c27 } from '../descriptors/data/399.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d403 as d403 } from '../descriptors/data/23.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d403;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateProductImportEntriesRequest"]:c0(),["CreateProductOptionRequest"]:c1(),["CreateProductOptionValueRequest"]:c2(),["DimensionsRequest"]:c3(),["GiftCardCustomAmountBoundsRequest"]:c4(),["GiftCardProductConfigurationRequest"]:c5(),["ImageInputFile"]:c6(),["ImageInputSourceURL"]:c7(),["ImageRequest"]:c8(),["ImportEntryRejection"]:c9(),["ImportOpeningStockRequest"]:c10(),["ImportProductRequest"]:c11(),["ImportProductVariantRequest"]:c12(),["InventoryItemCreateRequest"]:c13(),["MetadataRequest"]:c14(),["MoneyValue"]:c15(),["ProductImportEntryRequest"]:c16(),["ProductVariantSelectedOptionRequest"]:c17(),["QuantityPriceBreakRequest"]:c18(),["SharedCodec1539"]:c19(),["SharedCodec1540"]:c20(),["SharedCodec1541"]:c21(),["SharedCodec1542"]:c22(),["SharedCodec1543"]:c23(),["SharedCodec1544"]:c24(),["SharedCodec1545"]:c25(),["SharedCodec176"]:c26(),["SharedCodec247"]:c27(),["SharedCodec605"]:c28(),["SharedCodec606"]:c29(),["SharedCodec608"]:c30(),["WeightRequest"]:c31()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateProductImportEntriesRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
