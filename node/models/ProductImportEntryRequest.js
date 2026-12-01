import { d9455 as c0, d9456 as c1, d9457 as c3, d9458 as c4, d9459 as c12, d9460 as c17, d9454 as c18, d9461 as c22, d9462 as c23, d9463 as c24, d9464 as c25, d9465 as c27, d9466 as c28, d9467 as c29 } from '../descriptors/data/435.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8989 as c2, d8990 as c30 } from '../descriptors/data/407.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8326 as c5, d8327 as c6, d8328 as c7, d8315 as c13 } from '../descriptors/data/369.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9424 as c8, d9428 as c9, d9429 as c10, d9430 as c11, d9431 as c16 } from '../descriptors/data/433.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8185 as c14 } from '../descriptors/data/359.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8536 as c15 } from '../descriptors/data/382.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8751 as c19 } from '../descriptors/data/394.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9438 as c20, d9439 as c21, d9440 as c26 } from '../descriptors/data/434.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9431 as d9431 } from '../descriptors/data/433.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9431;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateProductOptionRequest"]:c0(),["CreateProductOptionValueRequest"]:c1(),["DimensionsRequest"]:c2(),["GiftCardCustomAmountBoundsRequest"]:c3(),["GiftCardProductConfigurationRequest"]:c4(),["ImageInputFile"]:c5(),["ImageInputSourceURL"]:c6(),["ImageRequest"]:c7(),["ImportEntryRejection"]:c8(),["ImportOpeningStockRequest"]:c9(),["ImportProductRequest"]:c10(),["ImportProductVariantRequest"]:c11(),["InventoryItemCreateRequest"]:c12(),["MetadataRequest"]:c13(),["MoneyValue"]:c14(),["PlatformFeeMoney"]:c15(),["ProductImportEntryRequest"]:c16(),["ProductVariantSelectedOptionRequest"]:c17(),["QuantityPriceBreakRequest"]:c18(),["SharedCodec140"]:c19(),["SharedCodec1481"]:c20(),["SharedCodec1482"]:c21(),["SharedCodec1483"]:c22(),["SharedCodec1484"]:c23(),["SharedCodec1485"]:c24(),["SharedCodec1486"]:c25(),["SharedCodec1487"]:c26(),["SharedCodec555"]:c27(),["SharedCodec556"]:c28(),["SharedCodec558"]:c29(),["WeightRequest"]:c30()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeProductImportEntryRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
