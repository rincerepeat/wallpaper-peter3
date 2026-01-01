export function funcformatTimeAgo(timestamp) {
    const now = Date.now();
    const diff = now - timestamp;
    
    // 一分钟以内
    if (diff < 60 * 1000) {
        return "刚刚";
    }
    
    // 一小时以内
    if (diff < 60 * 60 * 1000) {
        const minutes = Math.floor(diff / (60 * 1000));
        return `${minutes}分钟前`;
    }
    
    // 一天以内
    if (diff < 24 * 60 * 60 * 1000) {
        const hours = Math.floor(diff / (60 * 60 * 1000));
        return `${hours}小时前`;
    }
    
    // 三个月以内（按90天计算）
    if (diff < 90 * 24 * 60 * 60 * 1000) {
        const days = Math.floor(diff / (24 * 60 * 60 * 1000));
        // 30天以内显示天数
        if (days <= 30) {
            return `${days}天前`;
        }
        // 超过30天显示月数
        const months = Math.floor(days / 30);
        return `${months}月前`;
    }
    
    // 超过三个月返回null
    return null;
}
export function gotoHome(){
	uni.showModal({
		title:"提示",
		content:"页面有即将返回首页",
		showCancel:false,
		success: (res) => {
			if(res.confirm){
				uni.reLaunch({
					url:"/pages/index/index"
				})
			}
		}
	})
}