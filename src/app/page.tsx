"use server";

import "./index.css";
import Title from "antd/es/typography/Title";
import { Divider, Flex, message } from "antd";
import Link from "next/link";
import { listQuestionBankVoByPageUsingPost } from "@/api/questionBankController";
import { listQuestionVoByPageUsingPost } from "@/api/questionController";
import QuestionBankList from "@/components/QuestionBankList";
import QuestionList from "@/components/QuestionList";

/**
 * 主页
 */
export default async function HomePage() {
  const [r1, r2] = await Promise.allSettled([
    listQuestionBankVoByPageUsingPost({
      pageSize: 12,
      sortField: "createTime",
      sortOrder: "descend",
    }),
    listQuestionVoByPageUsingPost({
      pageSize: 12,
      sortField: "createTime",
      sortOrder: "descend",
    }),
  ]);

  let questionBankList, questionList;
  if (r1.status === "fulfilled") {
    questionBankList = (r1.value as API.BaseResponsePageQuestionBankVO_)?.data
      ?.records;
  } else {
    message.error("获取题库列表失败");
  }

  if (r2.status === "fulfilled") {
    questionList = (r2.value as API.BaseResponsePageQuestionVO_)?.data?.records;
  } else {
    message.error("获取题目列表失败");
  }

  return (
    <div id="homePage" className="max-width-content">
      <Flex justify="space-between" align="center">
        <Title level={3}>最新题库</Title>
        <Link href={"/banks"}>查看更多</Link>
      </Flex>
      <div>
        <QuestionBankList questionBankList={questionBankList ?? []} />
      </div>
      <Divider />
      <Flex justify="space-between" align="center">
        <Title level={3}>最新题目</Title>
        <Link href={"/questions"}>查看更多</Link>
      </Flex>
      <div>
        <QuestionList questionList={questionList ?? []}></QuestionList>
      </div>
    </div>
  );
}
