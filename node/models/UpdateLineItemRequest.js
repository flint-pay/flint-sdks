import { d9387 as c0, d9388 as c1, d9384 as c21, d9385 as c23, d9386 as c24 } from '../descriptors/data/425.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8673 as c2, d8674 as c6 } from '../descriptors/data/385.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8537 as c3 } from '../descriptors/data/375.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10784 as c4 } from '../descriptors/data/507.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10793 as c5 } from '../descriptors/data/508.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8793 as c7 } from '../descriptors/data/392.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10838 as c8, d10839 as c9, d10840 as c10, d10841 as c11, d10842 as c12, d10843 as c13, d10844 as c14, d10845 as c15, d10846 as c16, d10847 as c17, d10848 as c19 } from '../descriptors/data/510.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10675 as c18 } from '../descriptors/data/501.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9393 as c20, d9394 as c22 } from '../descriptors/data/426.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10891 as c25, d10892 as c26, d10893 as c27 } from '../descriptors/data/512.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8595 as c28 } from '../descriptors/data/379.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8361 as c29 } from '../descriptors/data/355.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8361 as d8361 } from '../descriptors/data/355.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8361;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["LineItemFulfillmentOriginRequestModel"]:c0(),["LineItemFulfillmentRequestModel"]:c1(),["MetadataRequest"]:c2(),["MoneyValue"]:c3(),["OrderCalculatedLineItemTaxRequest"]:c4(),["OrderLineItemModifierRequestModel"]:c5(),["SharedCodec3358"]:c6(),["SharedCodec3361"]:c7(),["SharedCodec3402"]:c8(),["SharedCodec3403"]:c9(),["SharedCodec3404"]:c10(),["SharedCodec3405"]:c11(),["SharedCodec3406"]:c12(),["SharedCodec3407"]:c13(),["SharedCodec3408"]:c14(),["SharedCodec3409"]:c15(),["SharedCodec3410"]:c16(),["SharedCodec3411"]:c17(),["SharedCodec3412"]:c18(),["SharedCodec3413"]:c19(),["SharedCodec550"]:c20(),["SharedCodec551"]:c21(),["SharedCodec552"]:c22(),["SharedCodec553"]:c23(),["SharedCodec554"]:c24(),["TaxCalculationRequestRequest"]:c25(),["TaxComponentRequestRequest"]:c26(),["TaxJurisdictionRequest"]:c27(),["TextModifierRequest"]:c28(),["UpdateLineItemRequest"]:c29()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateLineItemRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
