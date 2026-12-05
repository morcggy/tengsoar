@echo off
chcp 65001 >nul
setlocal enabledelayedexpansion

set "SRC_FILES=%~dp0files"
set "SRC_WEBSITE=%~dp0website"
set "DST=%~dp0upload"
set "DST_FILES=%~dp0upload\files"
set "MAXSIZE=26214400"

if not exist "%DST%" mkdir "%DST%"
if not exist "%DST_FILES%" mkdir "%DST_FILES%"

rem 1. 复制 files 下的 html 到 upload\files（仅 <25MB，覆盖）
if exist "%SRC_FILES%" (
    for %%F in ("%SRC_FILES%\*.html") do (
        if %%~zF LSS %MAXSIZE% (
            copy /Y "%%F" "%DST_FILES%\" >nul
            echo [复制] %%~nxF  ^(%%~zF 字节^)
        ) else (
            echo [跳过] %%~nxF  ^(%%~zF 字节，超过 25MB^)
        )
    )
) else (
    echo [警告] 目录不存在: %SRC_FILES%
)

rem 2. 复制 website 下所有内容（排除 VS Code 快捷方式），覆盖
if exist "%SRC_WEBSITE%" (
    robocopy "%SRC_WEBSITE%" "%DST%" /E /IS /XF "*Visual Studio Code*.lnk" >nul
    if errorlevel 8 (
        echo [错误] robocopy 复制 website 失败，错误码 %errorlevel%
    )
) else (
    echo [警告] 目录不存在: %SRC_WEBSITE%
)

echo 完成。
endlocal
pause