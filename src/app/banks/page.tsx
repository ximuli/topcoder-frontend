"use server";

import "./index.css";
import Title from "antd/es/typography/Title";
import { message } from "antd";
import { listQuestionBankVoByPageUsingPost } from "@/api/questionBankController";
import QuestionBankList from "@/components/QuestionBankList";

/**
 * 题库列表页
 */
export default async function BanksPage() {
  // 题库数量不多直接全量获取
  const pageSize = 200;
  const [r1] = await Promise.allSettled([
    listQuestionBankVoByPageUsingPost({
      pageSize,
      sortField: "createTime",
      sortOrder: "descend",
    }),
  ]);

  let questionBankList = [] as any;
  if (r1.status === "fulfilled") {
    questionBankList = (r1.value as API.BaseResponsePageQuestionBankVO_)?.data
      ?.records;
  } else {
    message.error("获取题库列表失败");
  }

  return (
    <div id="banksPage" className="max-width-content">
      <Title level={3}>题库大全</Title>
      <QuestionBankList questionBankList={questionBankList} />
    </div>
  );
}
