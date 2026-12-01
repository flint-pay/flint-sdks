import { d9368 as c0, d9351 as c18, d9352 as c19, d9353 as c20, d9354 as c21, d9355 as c22, d9356 as c23, d9357 as c24, d9358 as c25 } from '../descriptors/data/429.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9417 as c1, d9418 as c2, d9427 as c4, d9428 as c5 } from '../descriptors/data/432.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8180 as c3 } from '../descriptors/data/359.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9339 as c6, d9340 as c7, d9341 as c8, d9342 as c9, d9343 as c10, d9344 as c11, d9345 as c12, d9346 as c13, d9347 as c14, d9348 as c15, d9349 as c16, d9350 as c17 } from '../descriptors/data/428.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9418 as d9418 } from '../descriptors/data/432.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9418;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["GiftCardNotificationRecipient"]:c0(),["ImportGiftCardFunding"]:c1(),["ImportGiftCardRequest"]:c2(),["MoneyValue"]:c3(),["SharedCodec1476"]:c4(),["SharedCodec1477"]:c5(),["SharedCodec428"]:c6(),["SharedCodec429"]:c7(),["SharedCodec431"]:c8(),["SharedCodec432"]:c9(),["SharedCodec433"]:c10(),["SharedCodec434"]:c11(),["SharedCodec435"]:c12(),["SharedCodec436"]:c13(),["SharedCodec437"]:c14(),["SharedCodec438"]:c15(),["SharedCodec439"]:c16(),["SharedCodec440"]:c17(),["SharedCodec441"]:c18(),["SharedCodec442"]:c19(),["SharedCodec443"]:c20(),["SharedCodec444"]:c21(),["SharedCodec445"]:c22(),["SharedCodec446"]:c23(),["SharedCodec447"]:c24(),["SharedCodec448"]:c25()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeImportGiftCardRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
