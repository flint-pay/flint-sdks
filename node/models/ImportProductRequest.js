import { d9786 as c0, d9787 as c1, d9788 as c3, d9789 as c4, d9790 as c11, d9791 as c15, d9785 as c16, d9792 as c19, d9793 as c20, d9794 as c21, d9795 as c22, d9796 as c25, d9797 as c26, d9798 as c27 } from '../descriptors/data/451.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d9312 as c2, d9313 as c28 } from '../descriptors/data/422.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d8646 as c5, d8647 as c6, d8648 as c7 } from '../descriptors/data/384.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d9756 as c8, d9757 as c9, d9758 as c10, d9768 as c17, d9769 as c18 } from '../descriptors/data/449.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d8635 as c12 } from '../descriptors/data/383.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d8505 as c13 } from '../descriptors/data/374.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d8857 as c14 } from '../descriptors/data/397.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d9770 as c23 } from '../descriptors/data/450.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d9073 as c24 } from '../descriptors/data/409.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d9757 as d9757 } from '../descriptors/data/449.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9757;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateProductOptionRequest"]:c0(),["CreateProductOptionValueRequest"]:c1(),["DimensionsRequest"]:c2(),["GiftCardCustomAmountBoundsRequest"]:c3(),["GiftCardProductConfigurationRequest"]:c4(),["ImageInputFile"]:c5(),["ImageInputSourceURL"]:c6(),["ImageRequest"]:c7(),["ImportOpeningStockRequest"]:c8(),["ImportProductRequest"]:c9(),["ImportProductVariantRequest"]:c10(),["InventoryItemCreateRequest"]:c11(),["MetadataRequest"]:c12(),["MoneyValue"]:c13(),["PlatformFeeMoney"]:c14(),["ProductVariantSelectedOptionRequest"]:c15(),["QuantityPriceBreakRequest"]:c16(),["SharedCodec1510"]:c17(),["SharedCodec1511"]:c18(),["SharedCodec1512"]:c19(),["SharedCodec1513"]:c20(),["SharedCodec1514"]:c21(),["SharedCodec1515"]:c22(),["SharedCodec1516"]:c23(),["SharedCodec158"]:c24(),["SharedCodec578"]:c25(),["SharedCodec579"]:c26(),["SharedCodec581"]:c27(),["WeightRequest"]:c28()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeImportProductRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
