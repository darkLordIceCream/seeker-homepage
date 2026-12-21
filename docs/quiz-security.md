# Seeker 摄影知识对战安全建议

2026-12-21
· 设计评审稿。适用于公开传播的微信链接、异步约战和实时双人房。未查看线上账户配置，未改动 Cloudflare、R2 或业务代码。下列额度是试运行建议，须按活动规模实测调整。

## 1. 先区分参与和上榜

建议公开介绍页、少量固定体验题和缓存后的分部榜。游客不创建账号或房间，不触发邮件，不读取正式题库。正式账号验证邮箱后可练习和发起非排位好友局。若要控制名额，注册前就校验限量入场码，保留公开试玩。注册时确认分部并锁定，计分资格另行核实。

建议由分部负责人按成员发一次性认领码，或人工确认后开放个人和分部计分。认领码绑定分部、可撤销、有限期，在同一事务核对账号分部并消费，不能用它换分部。普通约战链接不能发放资格。若不具备核验条件，保留公开娱乐榜和待核验身份，获奖前复核。邮箱、IP、人机验证均不能证明一人一号或真实分部。分部排名只计入资格有效期间的正式局，避免一个小号大幅影响人数少的分部。

## 2. 分层防护

| 环节           | 建议                                                                                                                                                                                                                                                                                                                                                 |
| -------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 官网与活动入口 | 官网继续静态托管，活动 API 放在独立 Worker 和受 Cloudflare 代理的自定义域，游戏故障时官网仍能展示介绍和公告。子域便于分规则，不能隔离账户配额。核对并关停或限制不必要的 workers.dev、版本、预览和部署地址，Pages 预览开启 Access，测试环境不接生产库。检查题图是否还有公开 r2.dev 入口。                                                             |
| 突发流量       | 使用自动 DDoS 防护和 WAF 托管规则，限制异常方法与不合理请求。静态页面与题图走缓存，榜单可缓存 60 秒，限制分页。个人、验证码、对局接口禁用共享缓存。免费站点只有 1 条 WAF 限速规则，优先保护专用路径 /quiz/auth/send-code，按 IP 拦截突发，路径在全站唯一区分。不要对整站按 IP 低阈值封锁。                                                           |
| 爬虫和 AI      | 对活动内容按需限制可识别的训练爬虫及自动代理，保留官网需要的搜索与分享预览。robots.txt 只能表达意愿。免费 Bot Fight Mode 覆盖全域，WAF Skip 无法豁免，先测微信、接口和预览再决定。自建脚本和真人借助 AI 答题还须靠权限、配额和审核。                                                                                                                 |
| 注册和验证码   | 先做便宜的请求校验和限速，再用 Turnstile，Worker 调用 Siteverify 检查 success、hostname、action。令牌 5 分钟有效，按一次性使用，业务另做请求去重。注册首封邮件或高风险重发前验证，避免逐题弹窗。按目标邮箱、会话、来源和全站分别限额，预留配额后才调用发信服务。统一提示，避免泄露邮箱是否存在。验证码限时、单次有效、限制猜测次数，重发使旧码失效。 |
| 实时和异步约战 | 只允许已登录者显式确认接战。微信预览、爬虫或浏览器预取的 GET 只读，不抢座、不消费邀请码。短期邀请只认领空位，恢复凭证按玩家另发，服务端每次核对账号、房间、座位、题号和阶段。链接不带登录凭证，隐藏敏感日志。WebSocket 握手校验 Origin 白名单与会话，连接后限制消息类型、体积、频率及连接数，掉线清理并支持重连。                                    |
| 题库与结算     | 正式题库留在服务端，按局逐题发，图片文件名、EXIF、描述和公开映射不可泄题。按账号限制新题曝光，开题弃局也计入。正式异步题对手交卷前不公开答案和对手成绩，避免分享答案。服务端认定截止时间、首次选择和得分。待配记录条件更新，只有成功领取者可答。用唯一局号、事务和双方积分流水防止重试重复计分。                                                     |
| 投稿及后台     | 首版只接收纯文字和已有作品编号，不自动抓外链。昵称、投稿和解析按文本转义，拒绝 HTML，人工审核再上架。将来开放图片上传须限制大小、像素和类型，重编码、去定位信息并隔离待审文件。管理端用 Access、强多因素认证及最小权限，后端也要校验角色。改分、发码、导出和封禁留审计，定期演练恢复。                                                               |

## 3. 初始限额和异常处理

| 对象 | 试运行起点                                                                                                                                             |
| ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 邮件 | 同邮箱 60 秒 1 封、每小时 5 封。单个验证码 5 分钟过期，错 5 次作废。按预期参与人数和邮件预算另设全站小时与日上限，为老用户登录保留额度。               |
| 对局 | 同一账号同时 1 局进行中、最多 3 局待匹配。每对玩家每天最多 2 局计分，实时和异步合并计算。每账号每天先试 20 场计分，另限开题和弃局频率。                |
| 房间 | 每局 2 个座位。每连接每秒先试 5 条业务消息，单条上限 4 KiB，正常心跳另计。连续超限断开异常连接。                                                       |
| 隐私 | 公开昵称、分部、比赛成绩，隐藏邮箱、IP、内部 ID 和详细作答时间线。可重用的历史回放征得本人同意，移除身份信息。日志脱敏、限时保存，提供纠错和申诉渠道。 |

边缘 IP 限速适合拦突发。Workers Rate
Limiting 按 Cloudflare 位置近似计数，不能当作全站严格上限。验证码总预算、唯一认领、每日计分等用 DO 或 D1 原子操作落实，避免先查后写并发超额。共享 Wi-Fi、校园网和运营商出口可能有多人共用，IP 只作信号。

- **作弊复核。**
  短期多号、固定对手交替让分、长期异常答速和频繁弃题组合出现时，先暂缓相关积分并保留申诉。不凭高正确率、单一 IP 或切后台自动封号。可疑局作废时同时修正双方与分部榜。重要奖项可采用线下或现场加赛。
- **监控与降级。**
  观察 Worker 调用、发信量、验证码通过率、注册后完赛率、DO 活跃时长、D1 读写、R2 请求、错误率和微信入房成功率。按日预算 60% 提醒、80% 收紧新注册及开局、95% 暂停新局并优先结算在途比赛。发信服务单独设置硬额度。预留只读公告页和人工停开关，配额耗尽后动态功能仍可能中断。
- **费用边界。** Workers
  Free 同账户每天 10 万次请求，UTC 零时重置。付费时可限制单次 CPU，用量提醒不代表自动停费。Workers 消费上限只覆盖指定的请求与 CPU 超额费用，可能影响同账户其他 Worker，不能代替 DO、D1、R2 和邮件的预算控制。
- **上线验收。**
  在隔离测试环境验证两台手机同一 Wi-Fi 注册、微信分享预览不占位、重复点击不多发邮件、第三人无法查看战报、断线重试不重复计分、两个设备抢同一挑战只成交一次、停注册后仍能完赛、下一步能恢复。复核测试地址和公开缓存不暴露答案、令牌或个人信息。

## 官方资料与风险清单

- [DDoS](https://developers.cloudflare.com/ddos-protection/)、[WAF 套餐](https://developers.cloudflare.com/waf/)、[限速规则限制](https://developers.cloudflare.com/waf/rate-limiting-rules/)、[Workers 限速](https://developers.cloudflare.com/workers/runtime-apis/bindings/rate-limit/)
- [Turnstile 服务端验证](https://developers.cloudflare.com/turnstile/get-started/server-side-validation/)、[AI 爬虫策略](https://developers.cloudflare.com/bots/additional-configurations/block-ai-bots/)、[Bot Fight Mode](https://developers.cloudflare.com/bots/get-started/bot-fight-mode/)、[WebSocket 防护边界](https://developers.cloudflare.com/network/websockets/)
- [Worker 默认入口](https://developers.cloudflare.com/workers/configuration/routing/workers-dev/)、[Pages 预览](https://developers.cloudflare.com/pages/configuration/preview-deployments/)、[R2 公开入口](https://developers.cloudflare.com/r2/buckets/public-buckets/)、[Access](https://developers.cloudflare.com/cloudflare-one/access-controls/applications/http-apps/self-hosted-public-app/)
- [Workers 额度](https://developers.cloudflare.com/workers/platform/limits/)、[计费与开销控制](https://developers.cloudflare.com/workers/platform/pricing/)、[D1 事务](https://developers.cloudflare.com/d1/worker-api/d1-database/)
- [OWASP API 安全风险](https://owasp.org/API-Security/editions/2023/en/0x11-t10/)、[身份验证](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html)、[WebSocket](https://cheatsheetseries.owasp.org/cheatsheets/WebSocket_Security_Cheat_Sheet.html)、[文件上传](https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html)
