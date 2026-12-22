import { d9361 as c0, d9362 as c20 } from '../descriptors/data/424.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9832 as c1, d9833 as c2, d9834 as c8, d9835 as c11, d9829 as c12, d9836 as c13, d9837 as c14, d9838 as c15, d9839 as c16 } from '../descriptors/data/453.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8682 as c3, d8683 as c4, d8673 as c9 } from '../descriptors/data/385.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8684 as c5 } from '../descriptors/data/386.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9800 as c6, d9802 as c7 } from '../descriptors/data/451.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8537 as c10 } from '../descriptors/data/375.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9814 as c17 } from '../descriptors/data/452.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9122 as c18 } from '../descriptors/data/411.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8906 as c19 } from '../descriptors/data/399.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9802 as d9802 } from '../descriptors/data/451.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9802;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["DimensionsRequest"]:c0(),["GiftCardCustomAmountBoundsRequest"]:c1(),["GiftCardProductConfigurationRequest"]:c2(),["ImageInputFile"]:c3(),["ImageInputSourceURL"]:c4(),["ImageRequest"]:c5(),["ImportOpeningStockRequest"]:c6(),["ImportProductVariantRequest"]:c7(),["InventoryItemCreateRequest"]:c8(),["MetadataRequest"]:c9(),["MoneyValue"]:c10(),["ProductVariantSelectedOptionRequest"]:c11(),["QuantityPriceBreakRequest"]:c12(),["SharedCodec1539"]:c13(),["SharedCodec1540"]:c14(),["SharedCodec1541"]:c15(),["SharedCodec1542"]:c16(),["SharedCodec1543"]:c17(),["SharedCodec175"]:c18(),["SharedCodec246"]:c19(),["WeightRequest"]:c20()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeImportProductVariantRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
