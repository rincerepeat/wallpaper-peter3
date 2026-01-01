"use strict";
require("../common/vendor.js");
function funcformatTimeAgo(timestamp) {
  const now = Date.now();
  const diff = now - timestamp;
  if (diff < 60 * 1e3) {
    return "刚刚";
  }
  if (diff < 60 * 60 * 1e3) {
    const minutes = Math.floor(diff / (60 * 1e3));
    return `${minutes}分钟前`;
  }
  if (diff < 24 * 60 * 60 * 1e3) {
    const hours = Math.floor(diff / (60 * 60 * 1e3));
    return `${hours}小时前`;
  }
  if (diff < 90 * 24 * 60 * 60 * 1e3) {
    const days = Math.floor(diff / (24 * 60 * 60 * 1e3));
    if (days <= 30) {
      return `${days}天前`;
    }
    const months = Math.floor(days / 30);
    return `${months}月前`;
  }
  return null;
}
exports.funcformatTimeAgo = funcformatTimeAgo;
//# sourceMappingURL=../../.sourcemap/mp-weixin/utils/common.js.map
