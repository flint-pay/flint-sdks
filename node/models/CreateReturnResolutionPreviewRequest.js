import { d10987 as c0 } from '../descriptors/data/525.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8997 as c1, d8998 as c2 } from '../descriptors/data/407.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8171 as c3 } from '../descriptors/data/359.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8999 as c4, d9000 as c5, d9001 as c6 } from '../descriptors/data/408.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d11004 as c7, d11005 as c8, d11007 as c9, d11008 as c13, d10999 as c23, d11001 as c24, d11000 as c25, d11002 as c26, d11003 as c27 } from '../descriptors/data/526.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d10058 as c10, d10059 as c11 } from '../descriptors/data/469.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d9109 as c12 } from '../descriptors/data/414.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d11009 as c14, d11010 as c15, d11011 as c16, d11012 as c17, d11013 as c18, d11014 as c19, d11015 as c20, d11016 as c21, d11017 as c22 } from '../descriptors/data/527.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d10987 as d10987 } from '../descriptors/data/525.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10987;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateReturnResolutionPreviewRequest"]:c0(),["LineItemFulfillmentOriginRequestModel"]:c1(),["LineItemFulfillmentRequestModel"]:c2(),["MoneyValue"]:c3(),["OrderDraftLineItemTaxCalculationRequestModel"]:c4(),["OrderDraftTaxComponentRequestModel"]:c5(),["OrderDraftTaxJurisdictionRequestModel"]:c6(),["ReturnReplacementLineItemRequest"]:c7(),["ReturnReplacementTaxRequest"]:c8(),["ReturnResolutionAdjustmentRequest"]:c9(),["ReturnResolutionLineItemRequest"]:c10(),["SharedCodec101"]:c11(),["SharedCodec185"]:c12(),["SharedCodec2892"]:c13(),["SharedCodec2893"]:c14(),["SharedCodec2894"]:c15(),["SharedCodec2895"]:c16(),["SharedCodec2896"]:c17(),["SharedCodec2898"]:c18(),["SharedCodec2899"]:c19(),["SharedCodec2900"]:c20(),["SharedCodec574"]:c21(),["SharedCodec575"]:c22(),["SharedCodec576"]:c23(),["SharedCodec577"]:c24(),["SharedCodec578"]:c25(),["SharedCodec579"]:c26(),["SharedCodec580"]:c27()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateReturnResolutionPreviewRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
