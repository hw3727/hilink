import { IHilink } from "./hilink";
declare const tsHilink: IHilink;
export declare function deviceEventCallback(cb: Function): void;
export declare function init(): void;
/**
 * 转换设备数据返回JSON结构
 * @param result
 * @returns
 */
export declare function parse(result: string): any;
export default tsHilink;
