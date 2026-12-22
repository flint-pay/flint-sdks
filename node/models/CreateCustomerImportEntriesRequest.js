import { d8796 as c0, d8794 as c11, d8795 as c12 } from '../descriptors/data/392.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9123 as c1, d9124 as c5, d9128 as c6, d9120 as c9, d9121 as c10, d9125 as c13, d9126 as c14, d9127 as c15 } from '../descriptors/data/411.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d289 as c2 } from '../descriptors/data/14.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9789 as c3, d9791 as c4, d9796 as c7 } from '../descriptors/data/450.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8673 as c8 } from '../descriptors/data/385.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d289 as d289 } from '../descriptors/data/14.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d289;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddressRequest"]:c0(),["CreateCustomerAddressRequest"]:c1(),["CreateCustomerImportEntriesRequest"]:c2(),["CreateCustomerRequest"]:c3(),["CustomerImportEntryRequest"]:c4(),["CustomerOnAccountRequest"]:c5(),["DocumentTaxIDRequest"]:c6(),["ImportEntryRejection"]:c7(),["MetadataRequest"]:c8(),["SharedCodec1874"]:c9(),["SharedCodec1875"]:c10(),["SharedCodec2"]:c11(),["SharedCodec3"]:c12(),["SharedCodec425"]:c13(),["SharedCodec798"]:c14(),["TaxIdentityPatch"]:c15()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateCustomerImportEntriesRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
