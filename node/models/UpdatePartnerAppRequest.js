import { d8505 as c0 } from '../descriptors/data/374.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d10897 as c1 } from '../descriptors/data/514.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d10921 as c2, d10922 as c3, d10923 as c4, d10924 as c5, d10925 as c6, d10926 as c7, d10927 as c8, d10928 as c9, d10929 as c10, d10930 as c11, d10931 as c12, d10932 as c13 } from '../descriptors/data/515.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d8339 as c14 } from '../descriptors/data/353.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d8339 as d8339 } from '../descriptors/data/353.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8339;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["PartnerAppPermissionManifestEntryRequest"]:c1(),["SharedCodec3386"]:c2(),["SharedCodec3387"]:c3(),["SharedCodec3388"]:c4(),["SharedCodec3389"]:c5(),["SharedCodec3390"]:c6(),["SharedCodec3391"]:c7(),["SharedCodec3392"]:c8(),["SharedCodec3393"]:c9(),["SharedCodec3394"]:c10(),["SharedCodec3395"]:c11(),["SharedCodec3396"]:c12(),["SharedCodec3397"]:c13(),["UpdatePartnerAppRequest"]:c14()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdatePartnerAppRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
