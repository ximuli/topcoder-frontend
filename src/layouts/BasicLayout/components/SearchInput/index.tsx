"use client";

import { Input } from "antd";
import React from "react";
import { useRouter } from "next/navigation";

interface Props {}

/**
 * 搜索框组件
 */
const SearchInput = (props: Props) => {
  const router = useRouter();
  return (
    <div
      className="search-input"
      aria-hidden
      style={{
        display: "flex",
        alignItems: "center",
        marginInlineEnd: 24,
      }}
    >
      <Input.Search
        style={{
          borderRadius: 4,
          marginInlineEnd: 12,
        }}
        placeholder="搜索题目"
        onSearch={(value: string) => {
          router.push(`/questions?q=${value}`);
        }}
      />
    </div>
  );
};

export default SearchInput;
