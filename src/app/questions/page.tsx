"use server";

import "./index.css";
import Title from "antd/es/typography/Title";
import {message} from "antd";
import {listQuestionVoByPageUsingPost} from "@/api/questionController";
import QuestionTable from "@/components/QuestionTable/page";

// 添加类型注解，参数由 Next.js 注入
interface Props {
  searchParams: Record<string, string | string[]>;
}

/**
 * 题目列表页
 */
export default async function QuestionsPage({ searchParams }: Props) {
  const { q: searchText } = searchParams;

  let questionList: API.QuestionVO[] = [];
  let total = 0;

  const [r1] = await Promise.allSettled([
    listQuestionVoByPageUsingPost({
      title: searchText as string,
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
        <QuestionTable defaultQuestionList={questionList} defaultTotal={total} defaultSearchParams={{
          title: searchText as string,
        }} />
      </div>
  );
}
