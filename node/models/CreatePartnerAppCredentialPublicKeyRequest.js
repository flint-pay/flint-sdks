import { d393 as c0 } from '../descriptors/data/22.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10974 as c1 } from '../descriptors/data/519.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d393 as d393 } from '../descriptors/data/22.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d393;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreatePartnerAppCredentialPublicKeyRequest"]:c0(),["PartnerAppCredentialPublicKeyRequest"]:c1()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreatePartnerAppCredentialPublicKeyRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
