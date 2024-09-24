import { IHilink } from "./hilink";

declare global {
  interface Window {
    hilink: IHilink;
  }
}

export {};
