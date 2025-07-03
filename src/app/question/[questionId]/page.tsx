"use server";

import "./index.css";
import { message } from "antd";
import { getQuestionVoByIdUsingGet } from "@/api/questionController";
import QuestionDetailsComp from "@/components/QuestionDetailsComp";

/**
 * 题目详情页
 */
export default async function QuestionDetailsPage({
  params,
  searchParams,
}: {
  /**
   * 路由参数类型
   * https://nextjs.org/docs/14/app/api-reference/file-conventions/page
   */
  params: { questionId: string };
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  const { questionId } = params;

  const [r1] = await Promise.allSettled([
    getQuestionVoByIdUsingGet({
      id: questionId,
    }),
  ]);

  let questionDetails: API.QuestionVO = {};
  if (r1.status === "fulfilled") {
    questionDetails = (r1.value as API.BaseResponseQuestionVO_)?.data ?? {};
  } else {
    message.error("获取题目详情失败");
  }

  if (!questionDetails) {
    return <div>获取题目详情失败，请刷新重试</div>;
  }

  return (
    <div id="questionDetailsPage">
      <QuestionDetailsComp
        questionDetails={questionDetails}
      ></QuestionDetailsComp>
    </div>
  );
}
