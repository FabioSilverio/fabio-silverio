import { createContext, useContext } from "react";

export type IntroState = {
  /** a abertura (splash) ainda está na tela */
  splash: boolean;
  /** a abertura terminou e a página pode animar */
  ready: boolean;
  /** a sequência inteira acabou (inclui a gaveta no celular): o chat pode falar */
  chat: boolean;
};

export const IntroContext = createContext<IntroState>({ splash: false, ready: true, chat: true });
export const useIntro = () => useContext(IntroContext);
