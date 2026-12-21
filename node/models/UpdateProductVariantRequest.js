import { d9854 as c0, d9855 as c1, d9856 as c5, d9857 as c9, d9851 as c10, d9858 as c11, d9859 as c12, d9860 as c13, d9861 as c14 } from '../descriptors/data/454.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8699 as c2, d8700 as c3, d8688 as c6, d8690 as c16, d8691 as c17, d8689 as c18 } from '../descriptors/data/386.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8701 as c4, d8713 as c19 } from '../descriptors/data/387.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8552 as c7 } from '../descriptors/data/376.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8922 as c8 } from '../descriptors/data/400.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d9137 as c15 } from '../descriptors/data/412.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10945 as c20, d10946 as c21, d10947 as c22, d10948 as c23 } from '../descriptors/data/517.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8404 as c24 } from '../descriptors/data/358.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8404 as d8404 } from '../descriptors/data/358.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8404;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["GiftCardCustomAmountBoundsRequest"]:c0(),["GiftCardProductConfigurationRequest"]:c1(),["ImageInputFile"]:c2(),["ImageInputSourceURL"]:c3(),["ImageRequest"]:c4(),["InventoryItemCreateRequest"]:c5(),["MetadataRequest"]:c6(),["MoneyValue"]:c7(),["PlatformFeeMoney"]:c8(),["ProductVariantSelectedOptionRequest"]:c9(),["QuantityPriceBreakRequest"]:c10(),["SharedCodec1547"]:c11(),["SharedCodec1548"]:c12(),["SharedCodec1549"]:c13(),["SharedCodec1550"]:c14(),["SharedCodec178"]:c15(),["SharedCodec3361"]:c16(),["SharedCodec3362"]:c17(),["SharedCodec3363"]:c18(),["SharedCodec3365"]:c19(),["SharedCodec3437"]:c20(),["SharedCodec3438"]:c21(),["SharedCodec3439"]:c22(),["SharedCodec3440"]:c23(),["UpdateProductVariantRequest"]:c24()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateProductVariantRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
