# NLGS 全线实景对比

[打开三维查看器](https://intelfox9852.github.io/nlgs-viewer/)

选择 01–56 段或 8-2 互通样段，使用下方机位浏览。右上角可在增强仿真和原倾斜摄影间切换，保留相机位置。支持 WebGPU 和 WebGL2。建筑轮廓与高差按影像拟合，遮挡处、门窗和屋面细节为推算。

- [49 段球场侧楼](https://intelfox9852.github.io/nlgs-viewer/?part=49&view=courtwing)
- [50 段桥墩及护坡](https://intelfox9852.github.io/nlgs-viewer/?part=50&view=supports)
- [50 段桥下标线](https://intelfox9852.github.io/nlgs-viewer/?part=50&view=underlines)
- [51 段村边棚屋](https://intelfox9852.github.io/nlgs-viewer/?part=51&view=bluehome)
- [51 段村边整屋](https://intelfox9852.github.io/nlgs-viewer/?part=51&view=pairhouses)
- [49 段原倾斜摄影](https://intelfox9852.github.io/nlgs-viewer/?part=49&view=courtwing&photo)

GitHub Pages 仅托管页面、启动脚本和解码器。查看器、模型、实景和底图从腾讯云 COS 按需读取。云端发布完成后入口自动启用。建议使用新版 Edge 或 Chrome。

云端不可用时，持有本机发布包的用户可点“选择本机发布目录”，选择含 ready.json 的 8148704c5c1b 文件夹。浏览器在本机按需读取，关闭页面后结束访问。

底图 © EOX IT Services GmbH · EOXCloudless / Copernicus Sentinel 2016–17 · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)，原始分辨率 10 米，显示时重采样。第三方许可见 [vendor/LICENSE](vendor/LICENSE)。
