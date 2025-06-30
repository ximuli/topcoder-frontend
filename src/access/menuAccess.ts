import { MenuDataItem } from "@ant-design/pro-layout";
import { menuList } from "../../config/menu";
import checkAccess from "@/access/checkAccess";

const getAccessibleMenus = (
  loginUser: API.LoginUserVO,
  menus: MenuDataItem[] = menuList,
) => {
  return menus.filter((item) => {
    if (!checkAccess(loginUser, item.access)) {
      return false;
    }
    if (item.children) {
      getAccessibleMenus(loginUser, item.children);
    }
    return true;
  });
};

export default getAccessibleMenus;
