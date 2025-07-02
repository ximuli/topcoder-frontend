"use server";

import "./index.css";
import Title from "antd/es/typography/Title";
import {message} from "antd";
import {listQuestionVoByPageUsingPost} from "@/api/questionController";
import QuestionTable from "@/components/QuestionTable/page";

/**
 * 题目列表页
 */
export default async function QuestionsPage() {
  let questionList: API.QuestionVO[] = [];
  let total = 0;

  const [r1] = await Promise.allSettled([
    listQuestionVoByPageUsingPost({
      pageSize: 12,
      sortField: "createTime",
      sortOrder: "desc",
    }),
  ]);

  if (r1.status === "fulfilled") {
    questionList = (r1.value as API.BaseResponsePageQuestionVO_)?.data
        ?.records || [];
    total = (r1.value as API.BaseResponsePageQuestionVO_)?.data
        ?.total || 0;
  } else {
    message.error("获取题目列表失败");
  }

  return (
      <div id="QuestionsPage" className="max-width-content">
        <Title level={3}>题库大全</Title>
        <QuestionTable defaultQuestionList={questionList} defaultTotal={total} />
      </div>
  );
}
