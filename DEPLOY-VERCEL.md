# 部署到 Vercel（微信里用链接打开）

## 你需要准备

- 一个 **GitHub** 账号（推荐，和 Vercel 对接最省事）
- 一个 **Vercel** 账号（可用 GitHub 一键登录）

---

## 第一步：把代码放到 GitHub

### 1. 在 GitHub 新建仓库

1. 打开 https://github.com/new  
2. **Repository name** 填：`snake-game`（或任意英文名）  
3. 选 **Public**  
4. **不要**勾选 “Add a README”（本地已有文件）  
5. 点 **Create repository**

### 2. 上传本地文件夹里的 4 个文件

在新建仓库页面点 **uploading an existing file**，把下面文件拖进去（或选文件）：

- `index.html`
- `style.css`
- `game.js`
- `README.md`

底部填提交说明，点 **Commit changes**。

> 若你更熟悉 Git，也可在 `C:\Users\yyh\snake-game` 里执行（把 `你的用户名` 换成自己的）：
>
> ```powershell
> cd C:\Users\yyh\snake-game
> git add index.html style.css game.js README.md .gitignore
> git commit -m "Add snake mobile game"
> git branch -M main
> git remote add origin https://github.com/你的用户名/snake-game.git
> git push -u origin main
> ```

---

## 第二步：在 Vercel 导入并部署

1. 打开 https://vercel.com/signup ，用 **Continue with GitHub** 注册/登录  
2. 登录后点 **Add New… → Project**  
3. 在 **Import Git Repository** 里找到 `snake-game`，点 **Import**  
4. 配置页一般不用改：
   - **Framework Preset**：Other（或自动识别为静态站）
   - **Root Directory**：`./`
   - **Build Command**：留空
   - **Output Directory**：留空（根目录即网站根）
5. 点 **Deploy**，等待约 1 分钟  
6. 出现 **Congratulations** 后，复制页面上的地址，例如：  
   `https://snake-game-xxxxx.vercel.app`

这就是你的正式游戏链接。

---

## 第三步：在微信里打开

1. 复制上面的 `https://...vercel.app`  
2. 打开微信 → **文件传输助手**（或任意聊天）  
3. 粘贴链接并发送 → **点开链接**  
4. 在微信内置浏览器里点 **开始游戏**

可把这个链接存到备忘录，或发给朋友一起玩。

---

## 以后改游戏怎么更新？

1. 改本地 `game.js` / `style.css` 等  
2. 再 **Commit** 到 GitHub（网页上传新文件，或 `git push`）  
3. Vercel 会 **自动重新部署**（通常 1 分钟内生效）  
4. 微信里重新打开链接即可（必要时关掉页面再开）

---

## 常见问题

| 问题 | 处理 |
|------|------|
| Vercel 里看不到仓库 | GitHub 授权时勾选允许访问该仓库；或在 Vercel → Settings → Git 重新连接 |
| 微信打不开 / 提示不安全 | 确认链接是 `https://` 且以 `.vercel.app` 结尾 |
| 页面空白 | 确认 GitHub 根目录有 `index.html`，且 Vercel 未改 Root Directory |
| 国内打开慢 | 可改用 Gitee Pages 或国内云静态托管；Vercel 在国外，首次可能稍慢 |

---

## 不用 GitHub 的备选（需安装 Node）

安装 Node.js 后，在项目目录执行：

```powershell
cd C:\Users\yyh\snake-game
npx vercel
```

按提示登录 Vercel，完成后终端会打印 `https://xxx.vercel.app`。
