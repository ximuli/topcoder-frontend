import { useEffect, useState } from "react";
import { addUserSignInUsingPost } from "@/api/userController";
import { message } from "antd";

const useAddUserSignInRecord = () => {
  const [loading, setLoading] = useState<boolean>(true);

  // 请求后端执行签到
  const doFetch = async () => {
    setLoading(true);
    try {
      await addUserSignInUsingPost({});
    } catch (e: any) {
      message.error("签到失败", e.message);
    }

    setLoading(false);
  };

  useEffect(() => {
    doFetch();
  }, [])

  return { loading };
};

export default useAddUserSignInRecord;
