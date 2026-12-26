@echo off
chcp 65001 >nul
title 腾骧一班网页一键上传工具

echo ===================================================
echo   正在同步当前文件夹到 GitHub: morcggy/tengsoar
echo ===================================================
echo.

:: 1. 检查 Git 仓库
if not exist ".git" (
    echo [初始化] 正在初始化 Git 仓库...
    git init
    git branch -M main
)

:: 2. 检查并绑定远程 origin（幂等，每次运行都检查）
git remote get-url origin >nul 2>&1
if %errorlevel% neq 0 (
    echo [远程] 未检测到 origin，正在绑定...
    git remote add origin https://github.com/morcggy/tengsoar.git
) else (
    echo [远程] origin 已配置
)

:: 3. 先拉取远程最新内容并合并
echo.
echo [1/4] 正在拉取远程最新内容并合并...
git fetch origin
git merge origin/main --no-edit
if %errorlevel% neq 0 (
    echo.
    echo [警告] 合并出现冲突，请手动解决冲突后重新运行本脚本
    echo 冲突文件列表：
    git diff --name-only --diff-filter=U
    pause
    exit /b 1
)

:: 确保排除文件不在索引中（幂等）
git rm -r --cached upload >nul 2>&1
git rm --cached move.bat >nul 2>&1

echo [2/4] 正在扫描并添加当前文件夹的所有文件...
git add .

:: 5. 提交更改
echo.
set /p commit_msg="请输入本次更新的备注 (直接回车留空): "

git diff --cached --quiet
if %errorlevel%==0 (
    echo [3/4] 没有新更改，跳过提交。
) else (
    echo [3/4] 正在提交更改...
    if "%commit_msg%"=="" (
        echo.| git commit --allow-empty-message -F -
    ) else (
        git commit -m "%commit_msg%"
    )
)
:: 6. 推送到 GitHub
echo.
echo [4/4] 正在推送到 GitHub，请稍候...
git push -u origin main
if %errorlevel% neq 0 (
    echo.
    echo [警告] 推送失败。可能原因：网络问题、认证失败、或远程又有新提交
    echo 请检查后重新运行本脚本 不要盲目强制推送
    pause
    exit /b 1
)

echo.
echo ===================================================
echo 完成！
echo ===================================================
pause