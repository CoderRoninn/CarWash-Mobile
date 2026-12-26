import { Dimensions } from 'react-native';

const TABLET_BREAKPOINT = 600;

/**
 * Checks the initial window width
 * - Uses tablet layout at 600 dp or wider
 * - Uses phone layout below 600 dp
 */
export const isTablet = Dimensions.get('window').width >= TABLET_BREAKPOINT;
