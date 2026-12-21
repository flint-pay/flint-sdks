import { d9851 as c0, d9852 as c1, d9853 as c3, d9854 as c4, d9855 as c12, d9856 as c17, d9850 as c18, d9857 as c21, d9858 as c22, d9859 as c23, d9860 as c24, d9861 as c27, d9862 as c28, d9863 as c29 } from '../descriptors/data/454.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d9376 as c2, d9377 as c30 } from '../descriptors/data/425.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8699 as c5, d8700 as c6, d8688 as c13 } from '../descriptors/data/386.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8701 as c7 } from '../descriptors/data/387.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d9817 as c8 } from '../descriptors/data/451.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d9821 as c9, d9822 as c10, d9823 as c11, d9824 as c16, d9833 as c19, d9834 as c20 } from '../descriptors/data/452.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8552 as c14 } from '../descriptors/data/376.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8922 as c15 } from '../descriptors/data/400.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d9835 as c25 } from '../descriptors/data/453.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d9137 as c26 } from '../descriptors/data/412.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d9824 as d9824 } from '../descriptors/data/452.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9824;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateProductOptionRequest"]:c0(),["CreateProductOptionValueRequest"]:c1(),["DimensionsRequest"]:c2(),["GiftCardCustomAmountBoundsRequest"]:c3(),["GiftCardProductConfigurationRequest"]:c4(),["ImageInputFile"]:c5(),["ImageInputSourceURL"]:c6(),["ImageRequest"]:c7(),["ImportEntryRejection"]:c8(),["ImportOpeningStockRequest"]:c9(),["ImportProductRequest"]:c10(),["ImportProductVariantRequest"]:c11(),["InventoryItemCreateRequest"]:c12(),["MetadataRequest"]:c13(),["MoneyValue"]:c14(),["PlatformFeeMoney"]:c15(),["ProductImportEntryRequest"]:c16(),["ProductVariantSelectedOptionRequest"]:c17(),["QuantityPriceBreakRequest"]:c18(),["SharedCodec1540"]:c19(),["SharedCodec1541"]:c20(),["SharedCodec1542"]:c21(),["SharedCodec1543"]:c22(),["SharedCodec1544"]:c23(),["SharedCodec1545"]:c24(),["SharedCodec1546"]:c25(),["SharedCodec178"]:c26(),["SharedCodec605"]:c27(),["SharedCodec606"]:c28(),["SharedCodec608"]:c29(),["WeightRequest"]:c30()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeProductImportEntryRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
