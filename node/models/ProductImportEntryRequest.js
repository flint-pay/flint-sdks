import { d9446 as c0, d9447 as c1, d9448 as c3, d9449 as c4, d9450 as c12, d9451 as c17, d9445 as c18, d9452 as c22, d9453 as c23, d9454 as c24, d9455 as c25, d9456 as c27, d9457 as c28, d9458 as c29 } from '../descriptors/data/434.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8979 as c2, d8980 as c30 } from '../descriptors/data/406.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8321 as c5, d8322 as c6, d8323 as c7, d8310 as c13 } from '../descriptors/data/369.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9415 as c8, d9419 as c9, d9420 as c10, d9421 as c11, d9422 as c16 } from '../descriptors/data/432.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8180 as c14 } from '../descriptors/data/359.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8530 as c15 } from '../descriptors/data/382.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9359 as c19 } from '../descriptors/data/429.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9429 as c20, d9430 as c21, d9431 as c26 } from '../descriptors/data/433.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9422 as d9422 } from '../descriptors/data/432.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9422;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateProductOptionRequest"]:c0(),["CreateProductOptionValueRequest"]:c1(),["DimensionsRequest"]:c2(),["GiftCardCustomAmountBoundsRequest"]:c3(),["GiftCardProductConfigurationRequest"]:c4(),["ImageInputFile"]:c5(),["ImageInputSourceURL"]:c6(),["ImageRequest"]:c7(),["ImportEntryRejection"]:c8(),["ImportOpeningStockRequest"]:c9(),["ImportProductRequest"]:c10(),["ImportProductVariantRequest"]:c11(),["InventoryItemCreateRequest"]:c12(),["MetadataRequest"]:c13(),["MoneyValue"]:c14(),["PlatformFeeMoney"]:c15(),["ProductImportEntryRequest"]:c16(),["ProductVariantSelectedOptionRequest"]:c17(),["QuantityPriceBreakRequest"]:c18(),["SharedCodec140"]:c19(),["SharedCodec1478"]:c20(),["SharedCodec1479"]:c21(),["SharedCodec1480"]:c22(),["SharedCodec1481"]:c23(),["SharedCodec1482"]:c24(),["SharedCodec1483"]:c25(),["SharedCodec1484"]:c26(),["SharedCodec554"]:c27(),["SharedCodec555"]:c28(),["SharedCodec557"]:c29(),["WeightRequest"]:c30()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeProductImportEntryRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
