
const BASE_URL = 'https://tea.qingnian8.com/api/bizhi';

const BASE_URL1 = 'http://localhost:3000/api/bizhi'
export function request(config={}){	
	let {
		url,
		data={},
		method="GET",
		header={},
		baseURL
	} = config
	
	// 如果指定了baseURL，使用指定的URL，否则使用默认的BASE_URL
	url = (baseURL || BASE_URL) + url
	header['access-key'] = "hsl1115921"
	
	return new Promise((resolve,reject)=>{		
		uni.request({
			url,
			data,
			method,
			header,
			success:res=>{
				if(res.data.errCode===0){
					resolve(res.data)
				}else if(res.data.errCode === 400){
					uni.showModal({ 
						title:"错误提示",
						content:res.data.errMsg,
						showCancel:false
					})
					reject(res.data)
				}else{
					uni.showToast({
						title:res.data.errMsg,
						icon:"none"
					})
					reject(res.data)
				}				
			},
			fail:err=>{
				reject(err)
			}
		})
	})
}
