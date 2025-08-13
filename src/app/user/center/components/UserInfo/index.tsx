import React, { useState } from "react";
import "./index.css";

import Paragraph from "antd/es/typography/Paragraph";
import { Button, Form, Input, message } from "antd";
import { updateMyUserUsingPost } from "@/api/userController";
import { useDispatch } from "react-redux";
import { AppDispatch } from "@/stores";
import { setLoginUser } from "@/stores/loginUser";

interface Props {
  user: API.LoginUserVO;
}

/**
 * 用户信息组件
 * @param props
 * @constructor
 */
const UserInfo = (props: Props) => {
  const { user } = props;
  const dispatch = useDispatch<AppDispatch>();
  const [isEditing, setIsEditing] = useState(false);
  const [form] = Form.useForm();
  form.setFieldsValue(user);

  const handleSave = () => {
    const hide = message.loading("正在操作");
    const values = form.getFieldsValue();
    const payload: API.UserUpdateMyRequest = {
      phoneNumber: values.phoneNumber || "",
      email: values.email || "",
      grade: values.grade || "",
      workExperience: values.workExperience || "",
      expertiseDirection: values.expertiseDirection || "",
    };

    console.log("payload", payload);
    // 提交表单数据
    updateMyUserUsingPost(payload)
      .then((res) => {
        if (res.data) {
          console.log("updateMyUserUsingPost", res.data);
          message.success("操作成功");
          dispatch(setLoginUser({ ...user, ...payload }));
        }
      })
      .catch((e) => {
        message.error("操作失败");
      })
      .finally(() => {
        hide();
        setIsEditing(false);
      });
  };

  const handleCancel = () => {
    setIsEditing(!isEditing);
  };

  return (
    <>
      {isEditing ? (
        <Form form={form}>
          <Form.Item name="phoneNumber" label="手机号">
            <Input />
          </Form.Item>
          <Form.Item name="email" label="邮箱">
            <Input />
          </Form.Item>
          <Form.Item name="grade" label="年级">
            <Input />
          </Form.Item>
          <Form.Item name="workExperience" label="工作经验">
            <Input />
          </Form.Item>
          <Form.Item name="expertiseDirection" label="擅长方向">
            <Input />
          </Form.Item>
        </Form>
      ) : (
        <>
          <Paragraph>手机号：{props.user.phoneNumber}</Paragraph>
          <Paragraph>邮箱：{props.user.email}</Paragraph>
          <Paragraph>年级：{props.user.grade}</Paragraph>
          <Paragraph>工作经验：{props.user.workExperience}</Paragraph>
          <Paragraph>擅长方向：{props.user.expertiseDirection}</Paragraph>
        </>
      )}

      {/* 按钮操作 */}
      <div style={{ marginTop: 16 }}>
        {isEditing ? (
          <>
            <Button type="primary" onClick={handleSave}>
              保存
            </Button>
            <Button
              danger
              onClick={() => setIsEditing(false)}
              style={{ marginLeft: 8 }}
            >
              取消
            </Button>
          </>
        ) : (
          <Button type="primary" onClick={handleCancel}>
            修改资料
          </Button>
        )}
      </div>
    </>
  );
};

export default UserInfo;
