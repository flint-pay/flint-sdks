import { d9411 as c0 } from '../descriptors/data/431.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9368 as c1, d9351 as c20, d9352 as c21, d9353 as c22, d9354 as c23, d9355 as c24, d9356 as c25, d9357 as c26, d9358 as c27 } from '../descriptors/data/429.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9415 as c2, d9417 as c3, d9418 as c4, d9427 as c6, d9428 as c7 } from '../descriptors/data/432.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8180 as c5 } from '../descriptors/data/359.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9339 as c8, d9340 as c9, d9341 as c10, d9342 as c11, d9343 as c12, d9344 as c13, d9345 as c14, d9346 as c15, d9347 as c16, d9348 as c17, d9349 as c18, d9350 as c19 } from '../descriptors/data/428.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9411 as d9411 } from '../descriptors/data/431.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9411;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["GiftCardImportEntryRequest"]:c0(),["GiftCardNotificationRecipient"]:c1(),["ImportEntryRejection"]:c2(),["ImportGiftCardFunding"]:c3(),["ImportGiftCardRequest"]:c4(),["MoneyValue"]:c5(),["SharedCodec1476"]:c6(),["SharedCodec1477"]:c7(),["SharedCodec428"]:c8(),["SharedCodec429"]:c9(),["SharedCodec431"]:c10(),["SharedCodec432"]:c11(),["SharedCodec433"]:c12(),["SharedCodec434"]:c13(),["SharedCodec435"]:c14(),["SharedCodec436"]:c15(),["SharedCodec437"]:c16(),["SharedCodec438"]:c17(),["SharedCodec439"]:c18(),["SharedCodec440"]:c19(),["SharedCodec441"]:c20(),["SharedCodec442"]:c21(),["SharedCodec443"]:c22(),["SharedCodec444"]:c23(),["SharedCodec445"]:c24(),["SharedCodec446"]:c25(),["SharedCodec447"]:c26(),["SharedCodec448"]:c27()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeGiftCardImportEntryRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
