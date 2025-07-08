"use client";

import "bytemd/dist/index.css";
import "highlight.js/styles/vs.css";
import "./index.css";
import { Avatar, Card, List, Typography } from "antd";
import Link from "next/link";
import TagList from "@/components/TagList";
import Title from "antd/es/typography/Title";
import MdViewer from "@/components/MdViewer";
import useAddUserSignInRecord from "@/hooks/useAddUserSignInRecord";

interface Props {
  questionDetails: API.QuestionVO;
}

/**
 * 题目详情组件
 * @param props
 */
const QuestionDetailsComp = (props: Props) => {
  const { questionDetails } = props;

  // 签到
  useAddUserSignInRecord();
  return (
    <div className="question-details-comp">
      <Card>
        <Title level={1} style={{ fontSize: 24 }}>
          {questionDetails.title}
        </Title>
        <TagList tagList={questionDetails.tagList}></TagList>
        <div style={{marginBottom: 20 }}></div>
        <MdViewer value={questionDetails.content}></MdViewer>
      </Card>
      <Card title="推荐答案" style={{ marginTop: 20 }}>
        <MdViewer value={questionDetails.answer}></MdViewer>
      </Card>
    </div>
  );
};

export default QuestionDetailsComp;
