"use server";

import "./index.css";
import Title from "antd/es/typography/Title";
import { Avatar, Button, Card, message } from "antd";
import { getQuestionBankVoByIdUsingGet } from "@/api/questionBankController";
import Meta from "antd/es/card/Meta";
import Paragraph from "antd/es/typography/Paragraph";
import QuestionList from "@/components/QuestionList";

/**
 * 题库详情页
 */
export default async function BankDetailsPage({
  params,
  searchParams,
}: {
  /**
   * 路由参数类型
   * https://nextjs.org/docs/14/app/api-reference/file-conventions/page
   */
  params: { questionBankId: string };
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  const { questionBankId } = params;

  const [r1] = await Promise.allSettled([
    getQuestionBankVoByIdUsingGet({
      id: questionBankId,
      needQueryQuestionList: true,
      // 可扩展为分页查询
      pageSize: 200,
    }),
  ]);

  let bankDetails = null;
  let firstQuestionId = null;
  if (r1.status === "fulfilled") {
    bankDetails = (r1.value as API.BaseResponseQuestionBankVO_)?.data ?? {};
    firstQuestionId = bankDetails?.questionPage?.records?.[0]?.id ?? null;
  } else {
    message.error("获取题库列表失败");
  }

  if (!bankDetails) {
    return <div>获取题库详情失败，请刷新重试</div>;
  }

  return (
    <div id="BankDetailsPage" className="max-width-content">
      <Card style={{ marginBottom: 20 }}>
        <Meta
          avatar={<Avatar src={bankDetails.picture} size={72} />}
          title={
            <Title level={3} style={{ marginBottom: 0 }}>
              {bankDetails.title}
            </Title>
          }
          description={
          <>
            <Paragraph type="secondary">{bankDetails.description}</Paragraph>
            <Button
              type="primary"
              shape="round"
              href={`/bank/${questionBankId}/question/${firstQuestionId}`}
              disabled={!firstQuestionId}
            >开始刷题</Button>
          </>

          }
        />
      </Card>

      <QuestionList
        questionBankId={+questionBankId}
        cardTitle={`题目列表（${bankDetails?.questionPage?.total ?? 0}）`}
        questionList={bankDetails?.questionPage?.records ?? []}
      ></QuestionList>
    </div>
  );
}
