import { IHilink } from "./hilink";

declare global {
  interface Window {
    hilink?: IHilink;
    deviceEventCallback(resultCallback: string): void;
  }
}

export {};
