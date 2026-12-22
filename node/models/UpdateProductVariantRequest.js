import { d9832 as c0, d9833 as c1, d9834 as c5, d9835 as c8, d9829 as c9, d9836 as c10, d9837 as c11, d9838 as c12, d9839 as c13 } from '../descriptors/data/453.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8682 as c2, d8683 as c3, d8673 as c6, d8675 as c16, d8676 as c17, d8674 as c18 } from '../descriptors/data/385.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8684 as c4, d8698 as c19 } from '../descriptors/data/386.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8537 as c7 } from '../descriptors/data/375.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9122 as c14 } from '../descriptors/data/411.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8906 as c15 } from '../descriptors/data/399.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10927 as c20, d10928 as c21, d10929 as c22, d10930 as c23 } from '../descriptors/data/515.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8387 as c24 } from '../descriptors/data/357.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8387 as d8387 } from '../descriptors/data/357.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8387;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["GiftCardCustomAmountBoundsRequest"]:c0(),["GiftCardProductConfigurationRequest"]:c1(),["ImageInputFile"]:c2(),["ImageInputSourceURL"]:c3(),["ImageRequest"]:c4(),["InventoryItemCreateRequest"]:c5(),["MetadataRequest"]:c6(),["MoneyValue"]:c7(),["ProductVariantSelectedOptionRequest"]:c8(),["QuantityPriceBreakRequest"]:c9(),["SharedCodec1539"]:c10(),["SharedCodec1540"]:c11(),["SharedCodec1541"]:c12(),["SharedCodec1542"]:c13(),["SharedCodec175"]:c14(),["SharedCodec246"]:c15(),["SharedCodec3356"]:c16(),["SharedCodec3357"]:c17(),["SharedCodec3358"]:c18(),["SharedCodec3360"]:c19(),["SharedCodec3432"]:c20(),["SharedCodec3433"]:c21(),["SharedCodec3434"]:c22(),["SharedCodec3435"]:c23(),["UpdateProductVariantRequest"]:c24()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateProductVariantRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
