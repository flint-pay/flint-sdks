import { d9852 as c0, d9853 as c1, d9854 as c3, d9855 as c4, d9856 as c11, d9857 as c15, d9851 as c16, d9858 as c19, d9859 as c20, d9860 as c21, d9861 as c22, d9862 as c25, d9863 as c26, d9864 as c27 } from '../descriptors/data/454.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d9376 as c2, d9377 as c28 } from '../descriptors/data/425.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8699 as c5, d8700 as c6, d8688 as c12 } from '../descriptors/data/386.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8701 as c7 } from '../descriptors/data/387.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d9822 as c8, d9823 as c9, d9824 as c10, d9834 as c17, d9835 as c18 } from '../descriptors/data/452.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8552 as c13 } from '../descriptors/data/376.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8922 as c14 } from '../descriptors/data/400.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d9836 as c23 } from '../descriptors/data/453.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d9137 as c24 } from '../descriptors/data/412.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d9823 as d9823 } from '../descriptors/data/452.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9823;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateProductOptionRequest"]:c0(),["CreateProductOptionValueRequest"]:c1(),["DimensionsRequest"]:c2(),["GiftCardCustomAmountBoundsRequest"]:c3(),["GiftCardProductConfigurationRequest"]:c4(),["ImageInputFile"]:c5(),["ImageInputSourceURL"]:c6(),["ImageRequest"]:c7(),["ImportOpeningStockRequest"]:c8(),["ImportProductRequest"]:c9(),["ImportProductVariantRequest"]:c10(),["InventoryItemCreateRequest"]:c11(),["MetadataRequest"]:c12(),["MoneyValue"]:c13(),["PlatformFeeMoney"]:c14(),["ProductVariantSelectedOptionRequest"]:c15(),["QuantityPriceBreakRequest"]:c16(),["SharedCodec1545"]:c17(),["SharedCodec1546"]:c18(),["SharedCodec1547"]:c19(),["SharedCodec1548"]:c20(),["SharedCodec1549"]:c21(),["SharedCodec1550"]:c22(),["SharedCodec1551"]:c23(),["SharedCodec178"]:c24(),["SharedCodec605"]:c25(),["SharedCodec606"]:c26(),["SharedCodec608"]:c27(),["WeightRequest"]:c28()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeImportProductRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
