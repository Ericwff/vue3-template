export interface SystemView {
  /** 权限Id */
  id: string;
  /** 名称 */
  name: string;
  /** 所属应用 */
  appId: string;
  /** 图标 */
  icon: string;
  /** 顺序 */
  index: string;
  /** url跳转地址 */
  url: string;
  
  hidden:number;
  /**
   * 描述
   */
  appDescription:string;
}
