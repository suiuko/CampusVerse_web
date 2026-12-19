# CampusVerse

**[Explore in 3D](https://suiuko.github.io/CampusVerse_web/)** · [University of Sussex](https://suiuko.github.io/CampusVerse_web/?campus=sussex) · [Brighton Falmer](https://suiuko.github.io/CampusVerse_web/?campus=brighton_falmer) · [Research Lab](https://suiuko.github.io/CampusVerse_web/lab.html?tab=pilot) · [中文介绍](#中文介绍)

[![The University of Sussex in the interactive CampusVerse explorer. Open the live map.](./preview.jpg)](https://suiuko.github.io/CampusVerse_web/)

CampusVerse is a browser-based research demonstrator for outdoor robot navigation and selective 3D reconstruction. Explore two neighbouring campuses in Falmer, England, see where a route may fail, and inspect which missing measurements would help test it.

The **mini map** in the upper left shows your position in Walk mode and the camera focus in Explore. North stays up. The arrow tracks heading and the blue line follows the planned route. Tap the map for a campus overview or press the minus button to fold it.

## Take a short tour

| Open a scene | What to try |
| --- | --- |
| [North–South Road](https://suiuko.github.io/CampusVerse_web/?campus=sussex&mode=walk&building=w973853899) | Walk under the building at Chichester II. Try [Pevensey I](https://suiuko.github.io/CampusVerse_web/?campus=sussex&mode=walk&building=r7700982&reverse=1), [Arts Road](https://suiuko.github.io/CampusVerse_web/?campus=sussex&mode=walk&building=w1024663506) or [Biology Road](https://suiuko.github.io/CampusVerse_web/?campus=sussex&mode=walk&building=w644488769). |
| [Falmer House](https://suiuko.github.io/CampusVerse_web/?campus=sussex&mode=walk&building=r5650417) | Find the textured panel above the gate. In the [façade study](https://suiuko.github.io/CampusVerse_web/lab.html?tab=pilot), switch dates and drag the divider to compare a fused photo texture and a Gaussian render. |
| [Street scene](https://suiuko.github.io/CampusVerse_web/?campus=sussex&mode=walk&building=r5650417&life=1) | Try Layers to switch street details or fictional people and cars on and off. At the gate, bins, rails and bollards use approximate dimensions from recorded observations. Placement is illustrative. |
| [Robot route](https://suiuko.github.io/CampusVerse_web/?campus=sussex&mode=route&from=r9969123&to=w111280220&model=differential) | Switch between differential drive and Ackermann steering. Inspect blocked turns, stairs and alternative doors. |
| [Brighton Field Atlas](https://suiuko.github.io/CampusVerse_web/field.html?campus=brighton_falmer&view=validation) | Select a proposed validation stop or a route. Observations stay in your browser until you export a local copy. |
| [Campus simulations](https://suiuko.github.io/CampusVerse_web/lab.html?tab=drives) | Replay a simulated task. Compare it with the [field plan](https://suiuko.github.io/CampusVerse_web/lab.html?tab=visits) or the [synthetic budget experiment](https://suiuko.github.io/CampusVerse_web/lab.html?tab=budget). |

**Controls** — In Walk mode, use W/A/S/D and drag to look around. Press Esc to leave. On a phone, use the joystick and drag with a second finger to turn. Share copies a link to the current view. The [2D atlas](https://suiuko.github.io/CampusVerse_web/field.html?campus=sussex) also works without WebGL 2.

## Reading the evidence

- **Map** — OpenStreetMap footprints, paths and available tags provide the plan. Terrain is sampled from an Environment Agency digital terrain model. Many elevations of buildings, windows, arch profiles and decorations are illustrative. The planner uses 2D map geometry. Check access and ground conditions on site.
- **Recorded observations** — The Falmer House pilot compares renders with withheld images from 24 and 21 April 2026. Only derived crops and summary scores are shown. Distances to mapped walls include coverage effects. A candidate calibration reduced the median image gap at the gate but increased it at a second location on both days. The original mount was retained. Surveyed control accuracy remains unverified.
- **Simulation** — Budget comparisons and MuJoCo runs are computational experiments. The route checks and proposed visits do not establish real-world accessibility or robot performance. No real robot outcomes are claimed.

## 中文介绍

**[打开双校园三维地图](https://suiuko.github.io/CampusVerse_web/)**。选择 Sussex 或 Brighton Falmer，在「Walk」模式下用键盘或手机摇杆漫游。可以从 [Chichester II 车道拱门](https://suiuko.github.io/CampusVerse_web/?campus=sussex&mode=walk&building=w973853899) 出发，用「Route」比较差速与阿克曼转向约束，再到 [补测地图](https://suiuko.github.io/CampusVerse_web/field.html?campus=sussex&view=coverage) 查看拟采集点。

左上角小地图朝北显示。在漫游中，箭头表示当前位置与朝向，蓝线表示规划路线。点击切换全校视图，减号可收起。在 [街景示例](https://suiuko.github.io/CampusVerse_web/?campus=sussex&mode=walk&building=r5650417&life=1) 中打开 Layers 可以关闭示意人物与车辆。垃圾桶、护栏和路桩参考历史影像与激光点云估计尺寸，位置仅作示意。

[Falmer House 研究页](https://suiuko.github.io/CampusVerse_web/lab.html?tab=pilot) 可切换采集日期，对比照片贴图与 3D 高斯泼溅的渲染结果。历史传感器记录用于离线分析。建筑细节和拱门轮廓含示意建模，导航实验为仿真，独立控制点测量和真实机器人对照验证仍待开展。现场记录由浏览器本地保存，请自行导出备份。

## Credits and distribution

Map data © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), available under [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/), via [Geofabrik](https://download.geofabrik.de/europe/united-kingdom/england.html). Map snapshot dated 18 December 2026.

Terrain derived from the [LiDAR Composite DTM, 1 m](https://environment.data.gov.uk/dataset/13787b9a-26a4-4775-8523-806d13af58fc). © Environment Agency copyright and/or database right 2022. All rights reserved. [Open Government Licence v3.0](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/).

Vegetation and parked cars use geometry adapted from Kenney’s [Nature Kit](https://kenney.nl/assets/nature-kit) and [Car Kit](https://kenney.nl/assets/car-kit), released under [CC0](https://creativecommons.org/publicdomain/zero/1.0/).

This repository hosts the public GitHub Pages distribution. See [viewer notices](./licenses.txt) and [atlas notices](./field-licenses.txt). Research source code, sensor recordings, trajectories, user observations and learned weights are excluded.
