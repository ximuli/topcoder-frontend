import { MenuDataItem } from "@ant-design/pro-layout";
import { CrownOutlined } from "@ant-design/icons";
import AccessEnum from "@/access/accessEnum";

export const menuList: MenuDataItem[] = [
  {
    path: "/",
    name: "主页",
  },
  {
    path: "/banks",
    name: "题库",
  },
  {
    path: "/questions",
    name: "题目",
  },
  {
    path: "/mockInterview",
    name: "模拟面试",
  },
  {
    path: "/admin",
    name: "管理",
    icon: <CrownOutlined />,
    access: AccessEnum.ADMIN,
    children: [
      {
        path: "/admin/user",
        name: "用户管理",
        access: AccessEnum.ADMIN,
      },
      {
        path: "/admin/bank",
        name: "题库管理",
        access: AccessEnum.ADMIN,
      },
      {
        path: "/admin/question",
        name: "题目管理",
        access: AccessEnum.ADMIN,
      },
    ],
  },
];

// 根据全部路径查找菜单
export const findAllMenuItemByPath = (path: string): MenuDataItem | null => {
  return findMenuItemByPath(menuList, path);
};

// 根据路径查找菜单（递归）
export const findMenuItemByPath = (
  menus: MenuDataItem[],
  path: string,
): MenuDataItem | null => {
  for (const menu of menus) {
    if (menu.path === path) {
      return menu;
    }
    if (menu.children) {
      return findMenuItemByPath(menu.children, path);
    }
  }
  return null;
};
