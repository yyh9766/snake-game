# 国内部署：Gitee Pages（替代 Vercel）

Vercel 服务器在国外，国内微信 / Safari 经常打不开。改用 **Gitee Pages** 后，访问会快很多。

---

## 一、注册 Gitee

1. 打开 https://gitee.com/signup 注册（可用手机号）
2. 登录后完成 **实名认证**（开通 Pages 通常需要，在「设置 → 实名认证」）

---

## 二、从 GitHub 导入（最快，不用重新上传代码）

你的代码已在：https://github.com/yyh9766/snake-game

1. 登录 Gitee → 右上角 **+** → **从 GitHub / GitLab 导入仓库**
2. 按提示绑定 GitHub 账号
3. 选择仓库 **`snake-game`** → **导入**
4. 导入完成后，进入该仓库 → **管理** → 确认仓库为 **公开**

> 若找不到「导入」，可新建空仓库 `snake-game`，在仓库里点 **从 GitHub 拉取** 或本机执行文末 Git 命令。

---

## 三、开启 Gitee Pages

1. 打开导入后的仓库（例如 `https://gitee.com/yyh9766/snake-game`）
2. 左侧或顶部菜单找到 **「服务」→「Gitee Pages」**（有的在 **部署 → Pages**）
3. 配置：
   - **部署分支**：`main`（或 `master`）
   - **部署目录**：`/（根目录）`
   - 确保根目录有 **`index.html`**
4. 点 **启动** 或 **更新**
5. 等待 1～3 分钟，会显示访问地址，一般为：

   **`https://yyh9766.gitee.io/snake-game/`**

   （`yyh9766` 换成你的 Gitee 用户名，仓库名换成你的仓库名）

---

## 四、在微信里玩

1. 复制 Gitee Pages 给的 **https://xxx.gitee.io/...** 链接
2. 发到微信 **文件传输助手** → 点开
3. 应能较快看到「准备开始」→ **开始游戏**

以后改代码：推送到 Gitee 后，到 Pages 里再点一次 **更新**（部分账号会自动部署）。

---

## 五、本机推送到 Gitee（可选）

若已创建 Gitee 空仓库 `snake-game`：

```powershell
cd C:\Users\yyh\snake-game
git remote add gitee https://gitee.com/yyh9766/snake-game.git
git push -u gitee main
```

（把 `yyh9766` 换成你的 Gitee 用户名；首次 push 需输入 Gitee 账号密码或私人令牌）

---

## 六、和 Vercel 的关系

- **可以停用 Vercel**：在 vercel.com 删除项目即可，不影响 Gitee
- **微信里请用 Gitee 链接**，不要用 `vercel.app` 链接

---

## 常见问题

| 现象 | 处理 |
|------|------|
| 没有「Gitee Pages」菜单 | 先实名认证；确认仓库已设为 **公开** |
| Pages 要付费 | 新用户有时需开通 Gitee 增值服务；可改用下方「腾讯云静态托管」 |
| 更新后页面没变 | Pages 里手动点 **更新** |
| 仍打不开 | 把 Gitee 链接发我，或试 **腾讯云 CloudBase 静态托管**（国内 CDN） |

---

## 备选：腾讯云静态网站（国内 CDN）

若 Gitee Pages 不可用：

1. 打开 https://cloud.tencent.com/product/whost
2. 开通 **静态网站托管**（有免费额度）
3. 上传 `index.html`（或整个文件夹）
4. 绑定默认域名或自己的域名，用该 **https** 链接在微信打开
