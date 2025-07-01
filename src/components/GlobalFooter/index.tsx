import React from "react";
import "./index.css";

export default function GlobalFooter() {
  const currentYear = new Date().getFullYear();
  return (
    <div className="global-footer">
      <div>© {currentYear} Made with love - 程序猿 刷题平台</div>
      <div>
        <a href="https://github.com/ximuli" target="_blank">
          作者：烤土豆
        </a>
      </div>
    </div>
  );
}
