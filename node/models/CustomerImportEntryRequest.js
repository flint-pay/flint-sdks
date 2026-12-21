import { d8819 as c0, d8817 as c10, d8818 as c11 } from '../descriptors/data/394.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9146 as c1, d9147 as c4, d9151 as c5, d9143 as c8, d9144 as c9, d9148 as c12, d9149 as c13, d9150 as c14 } from '../descriptors/data/413.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9817 as c2, d9819 as c3, d9824 as c6 } from '../descriptors/data/452.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8696 as c7 } from '../descriptors/data/387.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9819 as d9819 } from '../descriptors/data/452.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9819;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddressRequest"]:c0(),["CreateCustomerAddressRequest"]:c1(),["CreateCustomerRequest"]:c2(),["CustomerImportEntryRequest"]:c3(),["CustomerOnAccountRequest"]:c4(),["DocumentTaxIDRequest"]:c5(),["ImportEntryRejection"]:c6(),["MetadataRequest"]:c7(),["SharedCodec1878"]:c8(),["SharedCodec1879"]:c9(),["SharedCodec2"]:c10(),["SharedCodec3"]:c11(),["SharedCodec428"]:c12(),["SharedCodec800"]:c13(),["TaxIdentityPatch"]:c14()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCustomerImportEntryRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
