import { d9446 as c0, d9447 as c1, d9448 as c3, d9449 as c4, d9450 as c11, d9451 as c15, d9445 as c16, d9452 as c18, d9453 as c19, d9454 as c20, d9455 as c21, d9458 as c23 } from '../descriptors/data/434.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8979 as c2, d8980 as c24 } from '../descriptors/data/406.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8321 as c5, d8322 as c6, d8323 as c7, d8310 as c12 } from '../descriptors/data/369.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9419 as c8, d9421 as c10 } from '../descriptors/data/432.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d958 as c9 } from '../descriptors/data/52.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8180 as c13 } from '../descriptors/data/359.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8530 as c14 } from '../descriptors/data/382.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9359 as c17 } from '../descriptors/data/429.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9431 as c22 } from '../descriptors/data/433.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d958 as d958 } from '../descriptors/data/52.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d958;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateProductOptionRequest"]:c0(),["CreateProductOptionValueRequest"]:c1(),["DimensionsRequest"]:c2(),["GiftCardCustomAmountBoundsRequest"]:c3(),["GiftCardProductConfigurationRequest"]:c4(),["ImageInputFile"]:c5(),["ImageInputSourceURL"]:c6(),["ImageRequest"]:c7(),["ImportOpeningStockRequest"]:c8(),["ImportProductInputOptioned"]:c9(),["ImportProductVariantRequest"]:c10(),["InventoryItemCreateRequest"]:c11(),["MetadataRequest"]:c12(),["MoneyValue"]:c13(),["PlatformFeeMoney"]:c14(),["ProductVariantSelectedOptionRequest"]:c15(),["QuantityPriceBreakRequest"]:c16(),["SharedCodec140"]:c17(),["SharedCodec1480"]:c18(),["SharedCodec1481"]:c19(),["SharedCodec1482"]:c20(),["SharedCodec1483"]:c21(),["SharedCodec1484"]:c22(),["SharedCodec557"]:c23(),["WeightRequest"]:c24()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeImportProductInputOptioned(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
