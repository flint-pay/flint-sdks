import { d9088 as c0, d9089 as c5 } from '../descriptors/data/412.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d11527 as c1, d11528 as c2, d11529 as c3 } from '../descriptors/data/556.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8072 as c4 } from '../descriptors/data/345.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8072 as d8072 } from '../descriptors/data/345.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8072;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["SharedCodec3211"]:c0(),["SharedCodec3343"]:c1(),["SharedCodec3344"]:c2(),["SharedCodec3345"]:c3(),["UpdateWebhookEndpointRequest"]:c4(),["WebhookSigningMethod"]:c5()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateWebhookEndpointRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
