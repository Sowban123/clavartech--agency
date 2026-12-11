import { createContext, useContext } from 'react';

/** True once the first-visit preloader has lifted; hero entrance animations wait for it. */
export const IntroContext = createContext(true);
export const useIntroDone = () => useContext(IntroContext);
