import { d8747 as c0, d8745 as c10, d8746 as c11 } from '../descriptors/data/391.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d9074 as c1, d9075 as c4, d9079 as c5, d9071 as c8, d9072 as c9, d9076 as c12, d9077 as c13, d9078 as c14 } from '../descriptors/data/409.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d9745 as c2, d9747 as c3, d9752 as c6 } from '../descriptors/data/448.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d8635 as c7 } from '../descriptors/data/383.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d9747 as d9747 } from '../descriptors/data/448.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9747;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddressRequest"]:c0(),["CreateCustomerAddressRequest"]:c1(),["CreateCustomerRequest"]:c2(),["CustomerImportEntryRequest"]:c3(),["CustomerOnAccountRequest"]:c4(),["DocumentTaxIDRequest"]:c5(),["ImportEntryRejection"]:c6(),["MetadataRequest"]:c7(),["SharedCodec1847"]:c8(),["SharedCodec1848"]:c9(),["SharedCodec2"]:c10(),["SharedCodec3"]:c11(),["SharedCodec401"]:c12(),["SharedCodec770"]:c13(),["TaxIdentityPatch"]:c14()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCustomerImportEntryRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
