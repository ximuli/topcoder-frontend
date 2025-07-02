"use client";

import "bytemd/dist/index.css";
import "highlight.js/styles/vs.css";
import "./index.css";
import { Avatar, Card, List, Typography } from "antd";
import Link from "next/link";
import TagList from "@/components/TagList";

interface Props {
  questionList?: API.QuestionVO[];
}

/**
 * 题目列表组件
 * @param props
 */
const QuestionBankList = (props: Props) => {
  const { questionList = [] } = props;

  return (
    <Card className="question-bank-list">
      <List
        dataSource={questionList}
        renderItem={(item) => (
          <List.Item extra={<TagList tagList={item.tagList} />}>
            <List.Item.Meta
              title={<Link href={`/question/${item.id}`}>{item.title}</Link>}
            />
          </List.Item>
        )}
      ></List>
    </Card>
  );
};

export default QuestionBankList;
