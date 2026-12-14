(async()=>{
const source={data:{version:2,prototypeName:'置业顾问端',pageId:'advisor',nodes:[],updatedAt:Date.now()},documents:{nodes:[{id:'advisor-requirements',type:'markdown',title:'客户管理与在线沟通 · 需求说明',readerMode:'split',markdown:'# 客户管理\n\n客户列表保留姓名、脱敏手机号、最近时间和沟通状态。移除列表中的楼盘、购房意向、重点客户标签及原因；取消只看重点客户功能及全部、未沟通、已沟通筛选 Tab。保留客户搜索及数量展示。\n\n# 在线沟通\n\n置业顾问端移除拨打电话功能：客户列表、客户详情及消息详情均不提供电话入口。移除回拨资格判断、隐私号拨号弹窗及相关提示。\n\n客户姓名与脱敏手机号继续展示，客户列表保留“在线沟通”，客户详情保留“在线发送消息”，消息详情保留文本、图片及常用语沟通功能。'}]},presentation:{layerSelectors:['dialog[open]']}};
const api=window.AxhubAnnotation;
const viewer=api.createAnnotationViewer({source,options:{emptyWhenNoData:true,getCurrentPageId:()=> 'advisor'}});
await viewer.start();
async function validate(){viewer.refresh();window.advisorAnnotationValidation=await api.validateAnnotationRuntime(source,{pageId:'advisor'});console.log('Advisor annotation validation',window.advisorAnnotationValidation)}
window.addEventListener('hashchange',validate);await validate();
})().catch(console.error);
