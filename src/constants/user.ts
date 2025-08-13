import AccessEnum from "@/access/accessEnum";

export const DEFAULT_USER: API.LoginUserVO = {
  userName: "未登录",
  userProfile: "暂无简介",
  userAvatar: "/assets/notLoginUser.png",
  userRole: AccessEnum.NOT_LOGIN,
};

// 用户角色枚举
export const USER_ROLE_ENUM = {
  USER: "user",
  ADMIN: "admin"
}

// 用户角色 => 文本映射
export const USER_ROLE_TEXT_MAP = {
  [USER_ROLE_ENUM.USER]: "普通用户",
  [USER_ROLE_ENUM.ADMIN]: "管理员"
}
