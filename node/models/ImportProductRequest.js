import { d9455 as c0, d9456 as c1, d9457 as c3, d9458 as c4, d9459 as c11, d9460 as c15, d9454 as c16, d9461 as c20, d9462 as c21, d9463 as c22, d9464 as c23, d9465 as c25, d9466 as c26, d9467 as c27 } from '../descriptors/data/435.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8989 as c2, d8990 as c28 } from '../descriptors/data/407.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8326 as c5, d8327 as c6, d8328 as c7, d8315 as c12 } from '../descriptors/data/369.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9428 as c8, d9429 as c9, d9430 as c10 } from '../descriptors/data/433.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8185 as c13 } from '../descriptors/data/359.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8536 as c14 } from '../descriptors/data/382.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8751 as c17 } from '../descriptors/data/394.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9438 as c18, d9439 as c19, d9440 as c24 } from '../descriptors/data/434.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9429 as d9429 } from '../descriptors/data/433.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9429;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateProductOptionRequest"]:c0(),["CreateProductOptionValueRequest"]:c1(),["DimensionsRequest"]:c2(),["GiftCardCustomAmountBoundsRequest"]:c3(),["GiftCardProductConfigurationRequest"]:c4(),["ImageInputFile"]:c5(),["ImageInputSourceURL"]:c6(),["ImageRequest"]:c7(),["ImportOpeningStockRequest"]:c8(),["ImportProductRequest"]:c9(),["ImportProductVariantRequest"]:c10(),["InventoryItemCreateRequest"]:c11(),["MetadataRequest"]:c12(),["MoneyValue"]:c13(),["PlatformFeeMoney"]:c14(),["ProductVariantSelectedOptionRequest"]:c15(),["QuantityPriceBreakRequest"]:c16(),["SharedCodec140"]:c17(),["SharedCodec1481"]:c18(),["SharedCodec1482"]:c19(),["SharedCodec1483"]:c20(),["SharedCodec1484"]:c21(),["SharedCodec1485"]:c22(),["SharedCodec1486"]:c23(),["SharedCodec1487"]:c24(),["SharedCodec555"]:c25(),["SharedCodec556"]:c26(),["SharedCodec558"]:c27(),["WeightRequest"]:c28()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeImportProductRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
