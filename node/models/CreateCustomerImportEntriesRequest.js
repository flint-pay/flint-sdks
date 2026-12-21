import { d8819 as c0, d8817 as c11, d8818 as c12 } from '../descriptors/data/394.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9146 as c1, d9147 as c5, d9151 as c6, d9143 as c9, d9144 as c10, d9148 as c13, d9149 as c14, d9150 as c15 } from '../descriptors/data/413.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d291 as c2 } from '../descriptors/data/14.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9817 as c3, d9819 as c4, d9824 as c7 } from '../descriptors/data/452.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8696 as c8 } from '../descriptors/data/387.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d291 as d291 } from '../descriptors/data/14.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d291;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddressRequest"]:c0(),["CreateCustomerAddressRequest"]:c1(),["CreateCustomerImportEntriesRequest"]:c2(),["CreateCustomerRequest"]:c3(),["CustomerImportEntryRequest"]:c4(),["CustomerOnAccountRequest"]:c5(),["DocumentTaxIDRequest"]:c6(),["ImportEntryRejection"]:c7(),["MetadataRequest"]:c8(),["SharedCodec1878"]:c9(),["SharedCodec1879"]:c10(),["SharedCodec2"]:c11(),["SharedCodec3"]:c12(),["SharedCodec428"]:c13(),["SharedCodec800"]:c14(),["TaxIdentityPatch"]:c15()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateCustomerImportEntriesRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
