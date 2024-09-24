import { IHilink } from "./hilink";
import { IHilinkCb } from "./hilink_cb";

declare global {
  interface Window {
    hilink?: IHilink<string>;
    hilinkCb: IHilinkCb;
    onDeviceEventCallback(): void;
    onResume(): void;
    onPause(): void;
    onNetworkChanged(): void;
    deviceEventCallback?: (resultCallback: string) => void;
  }
}

export {};
