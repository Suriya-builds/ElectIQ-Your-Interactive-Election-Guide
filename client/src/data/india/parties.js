// Master parties file — imports from sub-modules for organization
import { nationalParties } from './partiesNational';
import { northParties } from './partiesNorth';
import { southParties } from './partiesSouth';
import { eastParties } from './partiesEast';
import { westParties } from './partiesWest';

const parties = [
  ...nationalParties,
  ...northParties,
  ...southParties,
  ...eastParties,
  ...westParties,
];

export default parties;
