@echo off
chcp 65001 >nul
title 腾骧一班网页一键上传工具

echo ===================================================
echo   正在同步当前文件夹到 GitHub: morcggy/tengsoar
echo ===================================================
echo.

:: 1. 检查是否是 Git 仓库，如果不是则初始化
if not exist ".git" (
    echo [初始化] 检测到当前不是 Git 仓库，正在初始化并绑定远程地址...
    git init
    git remote add origin https://github.com/morcggy/tengsoar.git
    git branch -M main
) else (
    echo [检查] 当前文件夹已经是 Git 仓库。
)

:: 2. 暂存所有更改（包括新增的 HTML、修改的 HTML）
echo.
echo [1/3] 正在扫描并添加当前文件夹的所有文件...
git add .

:: 3. 提交更改
echo.
set /p commit_msg="请输入本次更新的备注 (直接回车默认填 '更新网页'): "
if "%commit_msg%"=="" set commit_msg=更新网页

echo.
echo [2/3] 正在提交更改...
git commit -m "%commit_msg%"

:: 4. 推送到 GitHub
echo.
echo [3/3] 正在推送到 GitHub，请稍候...
git push -u origin main

:: 如果推送失败（比如第一次推送遇到网络问题或需要认证），尝试拉取合并
if %errorlevel% neq 0 (
    echo.
    echo [警告] 直接推送失败，可能是由于远程有更新，尝试强制覆盖同步...
    git push -u origin main -f
)

echo.
echo ===================================================
echo 完成！
echo ===================================================
pause