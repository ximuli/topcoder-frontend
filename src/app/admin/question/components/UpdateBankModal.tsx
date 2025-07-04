import { Form, message, Modal, Select } from "antd";
import React, { useCallback, useEffect, useState } from "react";
import {
  addQuestionBankQuestionUsingPost,
  listQuestionBankQuestionVoByPageUsingPost,
  removeQuestionBankQuestionUsingPost,
} from "@/api/questionBankQuestionController";
import { listQuestionBankVoByPageUsingPost } from "@/api/questionBankController";

interface Props {
  visible: boolean;
  onCancel: () => void;
  questionId: number | string;
}

/**
 * 更新题目所属题库弹窗
 * @param props
 */
const UpdateBankModal: React.FC<Props> = (props) => {
  const { visible, questionId, onCancel } = props;
  const [form] = Form.useForm();
  const [questionBankList, setQuestionBankList] = useState<
    API.QuestionBankVO[]
  >([]);

  const handleSelectAndDeselect = useCallback(
    (value: API.QuestionBankVO["id"], apiType: string) => {
      const hide = message.loading("正在更新");
      const apiFn =
        apiType === "select"
          ? addQuestionBankQuestionUsingPost
          : removeQuestionBankQuestionUsingPost;
      const msg: string = apiType === "select" ? "绑定" : "解绑";
      apiFn({
        questionId,
        questionBankId: value,
      })
        .then(() => {
          message.success(`${msg}题库成功`);
        })
        .catch((e) => {
          message.error(`${msg}题库失败：${e?.message ?? "未知错误"}`);
        })
        .finally(() => {
          hide();
        });
    },
    [questionId],
  );

  // 获取所属题库列表
  const getCurrentQuestionBankIdList = async () => {
    try {
      const res = await listQuestionBankQuestionVoByPageUsingPost({
        questionId,
        pageSize: 20,
      });
      form.setFieldValue(
        "questionBankIdList",
        (res as API.BaseResponsePageQuestionBankQuestionVO_).data?.records?.map(
          (item) => item.questionBankId,
        ) ?? [],
      );
    } catch (error) {
      message.error("获取所属题库列表失败");
    }
  };

  useEffect(() => {
    if (questionId) {
      getCurrentQuestionBankIdList();
    }
  }, [questionId]);

  // 获取题库列表
  const getQuestionBankIdList = async () => {
    try {
      const res = await listQuestionBankVoByPageUsingPost({
        pageSize: 200,
        sortField: "createTime",
        sortOrder: "descend",
      });

      setQuestionBankList(
        (res as API.BaseResponsePageQuestionBankVO_)?.data?.records ?? [],
      );
    } catch (error) {
      message.error("获取题库列表失败");
    }
  };

  useEffect(() => {
    getQuestionBankIdList();
  }, []);

  return (
    <Modal
      destroyOnHidden
      title="更新所属题库"
      open={visible}
      footer={null}
      onCancel={onCancel}
    >
      <Form form={form} style={{ marginTop: 24 }}>
        <Form.Item label="所属题库" name="questionBankIdList">
          <Select
            mode="multiple"
            style={{ width: "100%" }}
            options={
              questionBankList?.length > 0
                ? questionBankList.map((item) => ({
                    label: item.title,
                    value: item.id,
                  }))
                : []
            }
            onSelect={(value: API.QuestionBankVO["id"]) => {
              handleSelectAndDeselect(value, "select");
            }}
            onDeselect={(value: API.QuestionBankVO["id"]) => {
              handleSelectAndDeselect(value, "deselect");
            }}
          ></Select>
        </Form.Item>
      </Form>
    </Modal>
  );
};
export default UpdateBankModal;
