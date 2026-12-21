import { d9376 as c0, d9377 as c23 } from '../descriptors/data/425.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d9854 as c1, d9855 as c2, d9856 as c9, d9857 as c13, d9851 as c14, d9858 as c15, d9859 as c16, d9860 as c17, d9861 as c18, d9862 as c21, d9863 as c22 } from '../descriptors/data/454.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8699 as c3, d8700 as c4, d8688 as c10 } from '../descriptors/data/386.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8701 as c5 } from '../descriptors/data/387.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d9822 as c6, d9824 as c8 } from '../descriptors/data/452.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d991 as c7 } from '../descriptors/data/53.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8552 as c11 } from '../descriptors/data/376.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8922 as c12 } from '../descriptors/data/400.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d9836 as c19 } from '../descriptors/data/453.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d9137 as c20 } from '../descriptors/data/412.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d991 as d991 } from '../descriptors/data/53.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d991;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["DimensionsRequest"]:c0(),["GiftCardCustomAmountBoundsRequest"]:c1(),["GiftCardProductConfigurationRequest"]:c2(),["ImageInputFile"]:c3(),["ImageInputSourceURL"]:c4(),["ImageRequest"]:c5(),["ImportOpeningStockRequest"]:c6(),["ImportProductInputSimple"]:c7(),["ImportProductVariantRequest"]:c8(),["InventoryItemCreateRequest"]:c9(),["MetadataRequest"]:c10(),["MoneyValue"]:c11(),["PlatformFeeMoney"]:c12(),["ProductVariantSelectedOptionRequest"]:c13(),["QuantityPriceBreakRequest"]:c14(),["SharedCodec1547"]:c15(),["SharedCodec1548"]:c16(),["SharedCodec1549"]:c17(),["SharedCodec1550"]:c18(),["SharedCodec1551"]:c19(),["SharedCodec178"]:c20(),["SharedCodec605"]:c21(),["SharedCodec606"]:c22(),["WeightRequest"]:c23()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeImportProductInputSimple(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
