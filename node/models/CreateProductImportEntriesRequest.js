import { d376 as c0 } from '../descriptors/data/21.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9455 as c1, d9456 as c2, d9457 as c4, d9458 as c5, d9459 as c13, d9460 as c18, d9454 as c19, d9461 as c23, d9462 as c24, d9463 as c25, d9464 as c26, d9465 as c28, d9466 as c29, d9467 as c30 } from '../descriptors/data/435.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8989 as c3, d8990 as c31 } from '../descriptors/data/407.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8326 as c6, d8327 as c7, d8328 as c8, d8315 as c14 } from '../descriptors/data/369.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9424 as c9, d9428 as c10, d9429 as c11, d9430 as c12, d9431 as c17 } from '../descriptors/data/433.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8185 as c15 } from '../descriptors/data/359.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8536 as c16 } from '../descriptors/data/382.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8751 as c20 } from '../descriptors/data/394.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9438 as c21, d9439 as c22, d9440 as c27 } from '../descriptors/data/434.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d376 as d376 } from '../descriptors/data/21.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d376;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateProductImportEntriesRequest"]:c0(),["CreateProductOptionRequest"]:c1(),["CreateProductOptionValueRequest"]:c2(),["DimensionsRequest"]:c3(),["GiftCardCustomAmountBoundsRequest"]:c4(),["GiftCardProductConfigurationRequest"]:c5(),["ImageInputFile"]:c6(),["ImageInputSourceURL"]:c7(),["ImageRequest"]:c8(),["ImportEntryRejection"]:c9(),["ImportOpeningStockRequest"]:c10(),["ImportProductRequest"]:c11(),["ImportProductVariantRequest"]:c12(),["InventoryItemCreateRequest"]:c13(),["MetadataRequest"]:c14(),["MoneyValue"]:c15(),["PlatformFeeMoney"]:c16(),["ProductImportEntryRequest"]:c17(),["ProductVariantSelectedOptionRequest"]:c18(),["QuantityPriceBreakRequest"]:c19(),["SharedCodec140"]:c20(),["SharedCodec1481"]:c21(),["SharedCodec1482"]:c22(),["SharedCodec1483"]:c23(),["SharedCodec1484"]:c24(),["SharedCodec1485"]:c25(),["SharedCodec1486"]:c26(),["SharedCodec1487"]:c27(),["SharedCodec555"]:c28(),["SharedCodec556"]:c29(),["SharedCodec558"]:c30(),["WeightRequest"]:c31()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateProductImportEntriesRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
