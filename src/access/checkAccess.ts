import AccessEnum from "@/access/accessEnum";

/**
 * 检查权限
 * @param loginUser 登录用户
 * @param needAccess 所需权限
 * @returns 是否有权限
 */
const checkAccess = (
  loginUser: API.LoginUserVO,
  needAccess = AccessEnum.NOT_LOGIN,
) => {
  // 获取当前用户具有的权限（如果未登录，则默认没有权限）
  const loginUserAccess = loginUser?.userRole ?? AccessEnum.NOT_LOGIN;

  if (needAccess === AccessEnum.NOT_LOGIN) {
    return true;
  }
  if (needAccess === AccessEnum.USER) {
    if (loginUserAccess === AccessEnum.NOT_LOGIN) {
      return false;
    }
  }

  if (needAccess === AccessEnum.ADMIN) {
    if (loginUserAccess !== AccessEnum.ADMIN) {
      return false;
    }
  }

  return true;
};

export default checkAccess;
