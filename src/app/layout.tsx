"use client";
import { AntdRegistry } from "@ant-design/nextjs-registry";
import BasicLayout from "@/layouts/BasicLayout";
import React, { useCallback, useEffect } from "react";
import { Provider, useDispatch } from "react-redux";
import "./globals.css";
import store, { AppDispatch } from "@/stores";
import AccessLayout from "@/access/AccessLayout";
import { setLoginUser } from "@/stores/loginUser";
import { getLoginUserUsingGet } from "@/api/userController";

const InitLayout: React.FC<
  Readonly<{
    children: React.ReactNode;
  }>
> = ({ children }) => {
  console.log("666");
  const dispatch = useDispatch<AppDispatch>();
  // 初始化逻辑，全局单次调用的代码可以写这里
  const doInit = useCallback(async () => {
    const res = await getLoginUserUsingGet();
    if (res.data) {
      // 登录成功，更新全局用户状态
      dispatch(setLoginUser(res.data as API.LoginUserVO));
    } else {
      // setTimeout(() => {
      //   const testUser = {
      //     userName: "测试登录",
      //     id: 1,
      //     userAvatar: "https://www.code-nav.cn/logo.png",
      //     userRole: AccessEnum.ADMIN,
      //   }
      //   dispatch(setLoginUser(testUser));
      // }, 3000)
    }
    console.log("init");
  }, []);

  useEffect(() => {
    doInit();
  }, []);

  return children;
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh">
      <body>
        <AntdRegistry>
          <Provider store={store}>
            <InitLayout>
              <BasicLayout>
                <AccessLayout>{children}</AccessLayout>
              </BasicLayout>
            </InitLayout>
          </Provider>
        </AntdRegistry>
      </body>
    </html>
  );
}
