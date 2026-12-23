import { d9470 as c0, d9471 as c5 } from '../descriptors/data/430.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d12037 as c1, d12038 as c2, d12039 as c3 } from '../descriptors/data/582.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8421 as c4 } from '../descriptors/data/360.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8421 as d8421 } from '../descriptors/data/360.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8421;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["SharedCodec3374"]:c0(),["SharedCodec3513"]:c1(),["SharedCodec3514"]:c2(),["SharedCodec3515"]:c3(),["UpdateWebhookEndpointRequest"]:c4(),["WebhookSigningMethod"]:c5()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateWebhookEndpointRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
