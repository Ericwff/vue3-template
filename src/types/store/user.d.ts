import { UserInfo } from '@/types/api/system/user';
export interface UserState {
  token: string | null;
  hasGetRouter: boolean;
  userInfo: UserInfo;
  /**临时token */
  accessToken: string;
  verificationToken: string;
  isFirstLogin: boolean;
  isAgreementFlag:number|string;
}
