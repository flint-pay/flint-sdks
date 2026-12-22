import { d8796 as c0, d8794 as c10, d8795 as c11 } from '../descriptors/data/392.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9123 as c1, d9124 as c4, d9128 as c5, d9120 as c8, d9121 as c9, d9125 as c12, d9126 as c13, d9127 as c14 } from '../descriptors/data/411.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9789 as c2, d9791 as c3, d9796 as c6 } from '../descriptors/data/450.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8673 as c7 } from '../descriptors/data/385.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9791 as d9791 } from '../descriptors/data/450.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9791;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddressRequest"]:c0(),["CreateCustomerAddressRequest"]:c1(),["CreateCustomerRequest"]:c2(),["CustomerImportEntryRequest"]:c3(),["CustomerOnAccountRequest"]:c4(),["DocumentTaxIDRequest"]:c5(),["ImportEntryRejection"]:c6(),["MetadataRequest"]:c7(),["SharedCodec1874"]:c8(),["SharedCodec1875"]:c9(),["SharedCodec2"]:c10(),["SharedCodec3"]:c11(),["SharedCodec425"]:c12(),["SharedCodec798"]:c13(),["TaxIdentityPatch"]:c14()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCustomerImportEntryRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
