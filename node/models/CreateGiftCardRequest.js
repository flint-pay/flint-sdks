import { d307 as c0 } from '../descriptors/data/16.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9368 as c1, d9351 as c17, d9352 as c18, d9353 as c19, d9354 as c20, d9355 as c21, d9356 as c22, d9357 as c23, d9358 as c24 } from '../descriptors/data/429.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8180 as c2 } from '../descriptors/data/359.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9320 as c3 } from '../descriptors/data/427.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9339 as c4, d9340 as c5, d9335 as c6, d9341 as c7, d9342 as c8, d9343 as c9, d9344 as c10, d9345 as c11, d9346 as c12, d9347 as c13, d9348 as c14, d9349 as c15, d9350 as c16, d9336 as c25, d9337 as c26, d9338 as c27 } from '../descriptors/data/428.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9405 as c28, d9406 as c29 } from '../descriptors/data/431.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d307 as d307 } from '../descriptors/data/16.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d307;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateGiftCardRequest"]:c0(),["GiftCardNotificationRecipient"]:c1(),["MoneyValue"]:c2(),["SharedCodec211"]:c3(),["SharedCodec428"]:c4(),["SharedCodec429"]:c5(),["SharedCodec430"]:c6(),["SharedCodec431"]:c7(),["SharedCodec432"]:c8(),["SharedCodec433"]:c9(),["SharedCodec434"]:c10(),["SharedCodec435"]:c11(),["SharedCodec436"]:c12(),["SharedCodec437"]:c13(),["SharedCodec438"]:c14(),["SharedCodec439"]:c15(),["SharedCodec440"]:c16(),["SharedCodec441"]:c17(),["SharedCodec442"]:c18(),["SharedCodec443"]:c19(),["SharedCodec444"]:c20(),["SharedCodec445"]:c21(),["SharedCodec446"]:c22(),["SharedCodec447"]:c23(),["SharedCodec448"]:c24(),["SharedCodec449"]:c25(),["SharedCodec450"]:c26(),["SharedCodec451"]:c27(),["SharedCodec455"]:c28(),["SharedCodec456"]:c29()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateGiftCardRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
