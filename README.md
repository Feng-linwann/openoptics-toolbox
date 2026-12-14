# OpenOptics Toolbox · 光电计算工具箱

**v0.1.0 | Educational optics and machine-vision calculators**

面向光电专业学生、实验教学与机器视觉原型设计的轻量计算工具箱。无需安装、无需联网、无需后端；所有参数均在浏览器本地处理。首版以中文界面为主，附英文模块名称与术语。

[在线使用 / Launch](https://feng-linwann.github.io/openoptics-toolbox/) · [跟做算例：条纹移动 0.1 px，深度变化多少？](docs/laser-triangulation.md) · [反馈计算问题](https://github.com/Feng-linwann/openoptics-toolbox/issues/new?template=calculation.md)

## Quick start / 快速开始

下载或克隆仓库后，使用 Chrome、Edge 或其他现代浏览器打开 `index.html`。也可将该文件单独复制到手机或电脑离线使用。选择模块，修改参数，点击计算。可以导出当前输入及结果的 JSON 文件，便于保留实验设计记录。

Open `index.html` in a modern browser. Select a module, enter values, and calculate. No build, network access, dependencies or account is required. Results can be exported to JSON.

## Modules / 功能

| 模块 | Module | 输出 |
| --- | --- | --- |
| 薄透镜成像 | Thin lens | 像距、带符号放大率、像高与光线图 |
| 机器视觉视场 | Field of view | 传感器尺寸、横纵视场、物方采样间隔、视角 |
| 镜头焦距反选 | Focal length selection | 理想焦距、纵向视场、放大率 |
| 景深估算 | Depth of field | 近远清晰边界、总景深、超焦距 |
| C/CS 接口匹配 | Flange distance | 名义轴向补偿及兼容性判断 |
| 沙姆倾斜成像 | Scheimpflug | 像面倾角、轴上像距、三面交线位置、截面图 |
| 线激光三角测量 | Laser triangulation | 三维坐标、局部深度灵敏度、截面图 |
| 衍射与采样 | Diffraction & sampling | 艾里斑直径、像元覆盖、理想截止及采样频率 |

## Examples / 可复核算例

1. 薄透镜：f=12 mm, u=24 mm, h=3 mm → v=24 mm, m=−1, h′=−3 mm。
2. 视场：f=12 mm, u=250 mm, 1280×1024 px, p=4.8 μm → 横向视场 121.856 mm、纵向视场 97.4848 mm、物方采样 95.2 μm/px。
3. C/CS：CS 相机配 C 镜头 → 名义 5 mm 同轴间隔；反向为 −5 mm，普通正厚度环不能解决。
4. 沙姆：f=12 mm, u=250 mm, θ=45° → θ′≈2.8864°，交线距光轴 250 mm。
5. 三角测量：b=60 mm, α=45°，条纹像素位于主点 → (X,Y,Z)=(0,0,60) mm。

## Model conventions / 模型约定

- 除专门标出的 μm、nm、px 和角度外，长度统一为 mm。所有默认数值均为合成示例，不是某型号硬件实测规格。
- 会聚薄透镜采用实物距 u>0，实像距 v>0、虚像距 v<0。FOV 与 DOF 的物距以理想主平面为起点；厂家所称工作距离往往从镜头前表面量起，二者不可直接等同。
- 景深使用位于薄透镜的理想光阑、几何弥散圆模型。令 K=f²/(Nc)，Dnear=sK/(K+s−f)，Dfar=sK/(K−s+f)，H=K+f。远端分母非正时远端为无穷远。衍射和实际镜头像差不在此模型内。
- 沙姆模块以 x 为轴向、y 为横向；透镜面 x=0，物面 x=−u+y·tanθ，像面 x=v−y·tanθ′。由两平面的共同交点可得 tanθ′=(v/u)tanθ。三面交线与 hinge rule（枢轴线）并非同一概念。此处不求实际机械倾转角、真实法兰距或楔形景深。
- 三角测量模块的相机坐标 +z 朝物体、+x 向右、+y 向下；光平面 x+z·tanα=b，射线 z((u−cx)/fx,(v−cy)/fy,1)。只处理沿 y 方向延伸的理想光平面、去畸变像素与无 skew 内参。局部深度灵敏度仅传播横向像素偏差，并非系统准确度。
- 衍射模块采用理想圆孔、像方有效 F 数；截止频率对应非相干成像。物方采样间隔、衍射斑与系统测量精度是不同概念。

## Testing / 测试

计算核心集中于 `index.html` 的 `optics-core` 脚本，方便单文件离线分发。`tests/core.test.cjs` 从同一文件加载计算核心，使用 Node.js 内置模块进行数值检查，无外部依赖：

```sh
node tests/core.test.cjs
```

覆盖实像、虚像、焦平面异常、视场反算、景深弥散圆复核、接口组合、沙姆交线、三角测量重投影及数值微分、衍射以及非法输入。真实相机、镜头和激光平面仍需实物验证；首版不包含设备 SDK、图像采集、相机标定或点云处理。

## References / 参考资料

- Edmund Optics, [Imaging Fundamentals](https://www.edmundoptics.com/knowledge-center/application-notes/imaging/6-fundamental-parameters-of-an-imaging-system/) and [Understanding Focal Length and Field of View](https://www.edmundoptics.com/knowledge-center/application-notes/imaging/understanding-focal-length-and-field-of-view/).
- Foundations of Image Systems Engineering, [Thin lenses](https://wandell.github.io/FISE-git/chapters/optics-03-thinlens.html).
- Steger, C., *A Comprehensive and Versatile Camera Model for Cameras with Tilt Lenses*, IJCV, [DOI 10.1007/s11263-016-0964-8](https://doi.org/10.1007/s11263-016-0964-8), Eq. (1).
- Basler, [C-mount Lenses](https://www.baslerweb.com/en/lenses/c-mount/).
- 三角测量及灵敏度由上述针孔射线–平面模型代数推导，可通过平面残差、重投影及有限差分验证。

## Roadmap / 后续可选方向

- 任意激光平面参数、批量像素坐标导入与 CSV 点云导出。
- 实际相机标定数据导入及不确定度传播。
- 波长、光圈与分辨率权衡曲线。
- 完整英文界面与更多课程实验算例。

These are proposed improvements, not existing features. Contributions and reproducible bug reports are welcome.

## License / 开源协议

MIT. See `LICENSE`. The release candidate uses a collective contributor copyright notice. AI assistance was used to generate the initial implementation, documentation and tests; further maintenance and physical validation remain open.
