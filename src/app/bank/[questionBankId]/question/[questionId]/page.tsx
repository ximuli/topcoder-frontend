"use server";

import "./index.css";
import { Flex, Menu, message } from "antd";
import { getQuestionBankVoByIdUsingGet } from "@/api/questionBankController";
import { getQuestionVoByIdUsingGet } from "@/api/questionController";
import Sider from "antd/es/layout/Sider";
import Title from "antd/es/typography/Title";
import { Content } from "antd/es/layout/layout";
import QuestionDetailsComp from "@/components/QuestionDetailsComp";
import Link from "next/link";
import React from "react";

// Menu 的类型定义
// https://ant.design/components/menu-cn
import type { MenuProps } from "antd";

type MenuItem = Required<MenuProps>["items"][number];

/**
 * 题库题目详情页
 */
export default async function BankQuestionPage({
  params,
  searchParams,
}: {
  /**
   * 路由参数类型
   * https://nextjs.org/docs/14/app/api-reference/file-conventions/page
   */
  params: { questionBankId: string; questionId: string };
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  const { questionBankId, questionId } = params;

  const [r1, r2] = await Promise.allSettled([
    getQuestionBankVoByIdUsingGet({
      // todo:  type need fix
      id: questionBankId,
      needQueryQuestionList: true,
      // 可扩展为分页查询
      pageSize: 200,
    }),
    getQuestionVoByIdUsingGet({
      id: +questionId,
    }),
  ]);

  let bankDetails = null;
  let bankQuestionMenuItemList: MenuItem[] = [];
  if (r1.status === "fulfilled") {
    bankDetails = (r1.value as API.BaseResponseQuestionBankVO_)?.data ?? {};
    bankQuestionMenuItemList =
      bankDetails?.questionPage?.records?.map((q) => {
        return {
          key: `${q.id}`,
          label: (
            <Link href={`/bank/${questionBankId}/question/${q.id}`}>
              {q.title}
            </Link>
          ),
        };
      }) ?? [];
  } else {
    message.error("获取题库列表失败");
  }

  let questionDetails: API.QuestionVO = {};
  if (r2.status === "fulfilled") {
    questionDetails = (r2.value as API.BaseResponseQuestionVO_)?.data ?? {};
  } else {
    message.error("获取题目详情失败");
  }

  if (!bankDetails) {
    return <div>获取题库详情失败，请刷新重试</div>;
  }

  if (!questionDetails) {
    return <div>获取题目详情失败，请刷新重试</div>;
  }

  return (
    <div id="bankQuestionPage">
      <Flex gap={24}>
        <Sider width={240} theme="light" style={{ padding: "24px 0" }}>
          <Title level={4} style={{ padding: "0 20px" }}>
            {bankDetails.title}
          </Title>
          <Menu
            selectedKeys={[`${questionDetails.id}`]}
            items={bankQuestionMenuItemList}
          ></Menu>
        </Sider>
        <Content>
          <QuestionDetailsComp
            questionDetails={questionDetails}
          ></QuestionDetailsComp>
        </Content>
      </Flex>
    </div>
  );
}
