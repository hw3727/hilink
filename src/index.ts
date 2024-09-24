import { IHilink } from "./hilink";

export const defaultHilink: IHilink = {
  getApp() {
    console.log('请使用华为设备');
  },
};

export default defaultHilink;
