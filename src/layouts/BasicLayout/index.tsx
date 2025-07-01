"use client";

import {
  GithubFilled,
  LogoutOutlined,
  SearchOutlined,
} from "@ant-design/icons";
import { ProLayout } from "@ant-design/pro-components";
import { Dropdown, Input, message } from "antd";
import React from "react";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import GlobalFooter from "@/components/GlobalFooter";
import { menuList } from "../../../config/menu";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/stores";
import getAccessibleMenus from "@/access/menuAccess";
import { userLogoutUsingPost } from "@/api/userController";
import { setLoginUser } from "@/stores/loginUser";
import { DEFAULT_USER } from "@/constants/user";

/**
 * 搜索框
 */
const SearchInput = () => {
  return (
    <div
      key="SearchOutlined"
      aria-hidden
      style={{
        display: "flex",
        alignItems: "center",
        marginInlineEnd: 24,
      }}
      onMouseDown={(e) => {
        e.stopPropagation();
        e.preventDefault();
      }}
    >
      <Input
        style={{
          borderRadius: 4,
          marginInlineEnd: 12,
        }}
        prefix={<SearchOutlined />}
        placeholder="搜索题目"
        variant="borderless"
      />
    </div>
  );
};

interface Props {
  children: React.ReactNode;
}

export default function BasicLayout({ children }: Props) {
  const pathname = usePathname();
  const loginUser = useSelector((state: RootState) => state.loginUser);
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();
  const [messageApi, contextHolder] = message.useMessage();

  const userLogout = async () => {
    try {
      await userLogoutUsingPost();
      messageApi.open({
        type: "success",
        content: "已退出登录！",
      });
      dispatch(setLoginUser(DEFAULT_USER));
      router.push("/user/login");
    } catch (e: any) {
      messageApi.open({
        type: "error",
        content: "操作失败，" + e.message,
      });
    }
    return;
  };

  return (
    <>
      {contextHolder}
      <div
        id="basicLayout"
        style={{
          height: "100vh",
          overflow: "auto",
        }}
      >
        <ProLayout
          title={"程序猿面试刷题平台"}
          layout={"top"}
          logo={
            <Image
              src="/assets/logo.png"
              alt="程序猿刷题"
              width={32}
              height={32}
            />
          }
          location={{
            pathname,
          }}
          avatarProps={{
            src: loginUser.userAvatar || "/assets/notLoginUser.png",
            size: "small",
            title: loginUser.userName || "烤土豆",
            render: (props, dom) => {
              return loginUser.id ? (
                <Dropdown
                  menu={{
                    items: [
                      {
                        key: "logout",
                        icon: <LogoutOutlined />,
                        label: "退出登录",
                      },
                    ],
                    onClick: (event: { key: React.Key }) => {
                      const { key } = event;
                      if (key === "logout") {
                        userLogout();
                      }
                    },
                  }}
                >
                  {dom}
                </Dropdown>
              ) : (
                <div
                  onClick={() => {
                    router.push("/user/login");
                  }}
                >
                  {dom}
                </div>
              );
            },
          }}
          actionsRender={(props) => {
            if (props.isMobile) return [];
            return [
              <SearchInput key="search" />,
              <a key="githubLink">
                <GithubFilled key="GithubFilled" />
              </a>,
            ];
          }}
          headerTitleRender={(logo, title, _) => {
            return (
              <a>
                {logo}
                {title}
              </a>
            );
          }}
          // 渲染底部栏
          footerRender={() => {
            return <GlobalFooter />;
          }}
          onMenuHeaderClick={(e) => console.log(e)}
          // 菜单数据
          menuDataRender={() => {
            return getAccessibleMenus(loginUser, menuList);
          }}
          menuItemRender={(item, dom) => (
            <Link href={item.path || "/"} target={item.target}>
              {dom}
            </Link>
          )}
        >
          {children}
        </ProLayout>
      </div>
    </>
  );
}
