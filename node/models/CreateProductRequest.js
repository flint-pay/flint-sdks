import { d9851 as c0, d9852 as c1, d9853 as c4, d9854 as c5, d9855 as c9, d9856 as c14, d9850 as c15, d9857 as c16, d9858 as c17, d9859 as c18, d9860 as c19, d9861 as c22, d9862 as c23, d9863 as c25 } from '../descriptors/data/454.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d406 as c2 } from '../descriptors/data/23.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d9376 as c3, d9377 as c26 } from '../descriptors/data/425.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8699 as c6, d8700 as c7, d8688 as c10 } from '../descriptors/data/386.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8701 as c8 } from '../descriptors/data/387.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8552 as c11 } from '../descriptors/data/376.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8922 as c12 } from '../descriptors/data/400.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d11284 as c13 } from '../descriptors/data/538.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d9137 as c20 } from '../descriptors/data/412.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d11303 as c21, d11304 as c24 } from '../descriptors/data/540.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d406 as d406 } from '../descriptors/data/23.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d406;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateProductOptionRequest"]:c0(),["CreateProductOptionValueRequest"]:c1(),["CreateProductRequest"]:c2(),["DimensionsRequest"]:c3(),["GiftCardCustomAmountBoundsRequest"]:c4(),["GiftCardProductConfigurationRequest"]:c5(),["ImageInputFile"]:c6(),["ImageInputSourceURL"]:c7(),["ImageRequest"]:c8(),["InventoryItemCreateRequest"]:c9(),["MetadataRequest"]:c10(),["MoneyValue"]:c11(),["PlatformFeeMoney"]:c12(),["ProductVariantRequest"]:c13(),["ProductVariantSelectedOptionRequest"]:c14(),["QuantityPriceBreakRequest"]:c15(),["SharedCodec1542"]:c16(),["SharedCodec1543"]:c17(),["SharedCodec1544"]:c18(),["SharedCodec1545"]:c19(),["SharedCodec178"]:c20(),["SharedCodec604"]:c21(),["SharedCodec605"]:c22(),["SharedCodec606"]:c23(),["SharedCodec607"]:c24(),["SharedCodec608"]:c25(),["WeightRequest"]:c26()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateProductRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
