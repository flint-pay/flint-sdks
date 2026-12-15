import { d8783 as c0, d8781 as c11, d8782 as c12 } from '../descriptors/data/393.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9109 as c1, d9110 as c5, d9114 as c6, d9106 as c9, d9107 as c10, d9111 as c13, d9112 as c14, d9113 as c15 } from '../descriptors/data/411.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d283 as c2 } from '../descriptors/data/14.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9780 as c3, d9782 as c4, d9787 as c7 } from '../descriptors/data/450.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8660 as c8 } from '../descriptors/data/385.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d283 as d283 } from '../descriptors/data/14.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d283;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddressRequest"]:c0(),["CreateCustomerAddressRequest"]:c1(),["CreateCustomerImportEntriesRequest"]:c2(),["CreateCustomerRequest"]:c3(),["CustomerImportEntryRequest"]:c4(),["CustomerOnAccountRequest"]:c5(),["DocumentTaxIDRequest"]:c6(),["ImportEntryRejection"]:c7(),["MetadataRequest"]:c8(),["SharedCodec1859"]:c9(),["SharedCodec1860"]:c10(),["SharedCodec2"]:c11(),["SharedCodec3"]:c12(),["SharedCodec409"]:c13(),["SharedCodec782"]:c14(),["TaxIdentityPatch"]:c15()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateCustomerImportEntriesRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
