import { d300 as c0 } from '../descriptors/data/15.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9411 as c1 } from '../descriptors/data/431.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9368 as c2, d9351 as c21, d9352 as c22, d9353 as c23, d9354 as c24, d9355 as c25, d9356 as c26, d9357 as c27, d9358 as c28 } from '../descriptors/data/429.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9415 as c3, d9417 as c4, d9418 as c5, d9427 as c7, d9428 as c8 } from '../descriptors/data/432.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8180 as c6 } from '../descriptors/data/359.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9339 as c9, d9340 as c10, d9341 as c11, d9342 as c12, d9343 as c13, d9344 as c14, d9345 as c15, d9346 as c16, d9347 as c17, d9348 as c18, d9349 as c19, d9350 as c20 } from '../descriptors/data/428.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d300 as d300 } from '../descriptors/data/15.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d300;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateGiftCardImportEntriesRequest"]:c0(),["GiftCardImportEntryRequest"]:c1(),["GiftCardNotificationRecipient"]:c2(),["ImportEntryRejection"]:c3(),["ImportGiftCardFunding"]:c4(),["ImportGiftCardRequest"]:c5(),["MoneyValue"]:c6(),["SharedCodec1476"]:c7(),["SharedCodec1477"]:c8(),["SharedCodec428"]:c9(),["SharedCodec429"]:c10(),["SharedCodec431"]:c11(),["SharedCodec432"]:c12(),["SharedCodec433"]:c13(),["SharedCodec434"]:c14(),["SharedCodec435"]:c15(),["SharedCodec436"]:c16(),["SharedCodec437"]:c17(),["SharedCodec438"]:c18(),["SharedCodec439"]:c19(),["SharedCodec440"]:c20(),["SharedCodec441"]:c21(),["SharedCodec442"]:c22(),["SharedCodec443"]:c23(),["SharedCodec444"]:c24(),["SharedCodec445"]:c25(),["SharedCodec446"]:c26(),["SharedCodec447"]:c27(),["SharedCodec448"]:c28()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateGiftCardImportEntriesRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
